# Scenario 8: ten million documents by morning

**Product:** tag 10 million support tickets before 8 a.m.
**Lesson:** when nobody is waiting, almost every rule flips.

## The situation

Arjun reuses his chat setup: small batches, low latency, 200 parallel calls. After 12 hours it's 9% done. Then it crashes and starts again from zero.

**Arjun's first answer:** "More parallel calls."

## Walk through it

**1. Clarify.** Does anyone care when *one* document finishes? No. Only when the last one does. So latency is irrelevant and **throughput** is everything.

**2. Count.** 1,500 tokens in, 150 out, each. At an assumed 10,000 tokens per second per GPU for both:

```
10M × 1,650 tokens ÷ 10,000 = 1,650,000 GPU-seconds ≈ 458 GPU-hours
In 12 hours: about 39 GPUs
```

**3. Find the limit.** Compute, and mostly prefill: 91% of the tokens are input. Of the 1,500 input tokens, 1,000 are the same tagging instructions.

**4. Fix.**

```mermaid
flowchart LR
    D[("10M tickets")] --> F["Remove duplicates,<br/>rules handle easy ones"]
    F --> Q["Work queue<br/>small shards"]
    Q --> W1["GPU worker<br/>large batches"]
    Q --> W2["GPU worker<br/>large batches"]
    W1 & W2 --> R[("Results saved<br/>per ticket ID")]
    R -->|"unfinished shards"| Q
```

1. **Put the shared instructions first** and cache them. Work falls to about 181 GPU-hours, or **16 GPUs** instead of 39.
2. **Skip work:** remove duplicates and let simple rules handle obvious tickets.
3. **Try a small model.** Tagging may not need a large one. Check on a labelled sample.
4. **Large batches.** Keep the queue full. Don't tune for first-token time.
5. **Shorten the output.** `{"tag":"billing"}` instead of a paragraph.
6. **Save as you go.** Small shards, results stored by ticket ID, so repeating a shard is harmless.
7. **Use interruptible machines.** They're cheaper, and step 6 makes interruptions harmless.

If you use an API, look at its batch option: usually cheaper, in return for slower delivery.

**5. The cost.** Individual results may take hours to appear. This setup would be awful for chat, so don't share a server without strict priorities.

**6. Prove it.** Run 10,000 tickets first. Check quality, measure tokens per second, *then* calculate the full run. Never discover a prompt bug at ticket 9 million.

## If they push further

**"One shard keeps crashing."** Probably one bad document. Retry a few times, set it aside, and continue.

**"Can it use the chat servers at night?"** Yes, it's a good way to fill idle GPUs, if chat can push batch work out immediately.
