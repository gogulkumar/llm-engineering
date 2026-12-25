# Scenario 4: answers stall as conversations get longer

**Product:** a companion app where people chat for hours.
**Lesson:** the cost of a user grows while they use your product.

## The situation

Launch day is fine. By 9 p.m. each day, answers pause and first words take ten seconds or more. The number of users is the *same* as at lunch. The log repeats: `preempted ... because there is not enough KV cache space`.

**Arjun's first answer:** "Memory leak. Restart it every night."

## Walk through it

**1. Clarify.** What differs between lunch and 9 p.m.? Not users. **Conversation length.**

**2. Count.** On the 8B model with 56 GB for KV cache:

| Average conversation | KV cache each | Fit on one GPU |
|---|---|---|
| 1,000 tokens (lunch) | 0.13 GB | 426 |
| 5,000 tokens | 0.66 GB | 85 |
| 20,000 tokens (9 p.m.) | 2.6 GB | 21 |

Same users, one twentieth of the room.

**3. Find the limit.** KV memory. The server lets requests in while they're small, then they grow. When memory fills, it evicts one and later recomputes it, and the recomputing uses up capacity too.

```mermaid
stateDiagram-v2
    [*] --> Waiting
    Waiting --> Running: memory available
    Running --> Running: one more token, one more slot of memory
    Running --> Preempted: memory full
    Preempted --> Waiting: progress must be recomputed
    Running --> Finished
    Finished --> [*]
```

**4. Fix.** The surprising one first: **let fewer requests in**. From `python labs/batching_sim.py memory`:

| Max running at once | Evictions | Longest freeze | First token, median | Tokens/s |
|---|---|---|---|---|
| 64 | 90 | 1,080 ms | 9.57 s | 1,616 |
| 28 | 0 | 59 ms | 7.93 s | 1,731 |

Fewer at once gave *better* results on every measure, because no work was thrown away.

But first tokens still take 8 seconds: the GPU is overloaded either way. The limit stopped the waste. It didn't create capacity. So also:
1. Keep recent turns and summarise older ones. Set a maximum context length.
2. Free up memory: 8-bit weights, or a quantized KV cache after quality checks.
3. Add GPUs.

**5. The cost.** Summaries forget things, and in a companion app that *is* the product. Consider saving key facts separately. Summarising also changes the start of the prompt and breaks prefix caching, so do it occasionally in large steps, not every turn.

**6. Prove it.** Evictions near zero, KV usage high but not pinned at 100%, first-token time at 9 p.m.

## If they push further

**"Why not move the cache to CPU memory?"** Good for idle conversations, if loading is faster than recomputing. It helps less with requests that are actively generating, which need their cache on the GPU at every step.

**"Is this the same as an out-of-memory crash?"** No. Eviction is the scheduler coping. A crash usually means something outside its accounting took memory, such as another process on the GPU.
