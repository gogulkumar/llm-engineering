# Scenario 3: one long document freezes everyone's chat

**Product:** an office assistant used for both quick chat and document summaries.
**Lesson:** averages hide interference between different kinds of work.

## The situation

Users complain that answers "stop in the middle of a sentence for a few seconds." The average speed looks perfect. Load is low. It can't be reproduced in testing.

**Arjun's first answer:** "The network must be flaky."

## Walk through it

**1. Clarify.** Does it stop *before* the first word or *during* the answer? During. So look at the gaps between tokens, not TTFT.

**2. Count.** Chat prompts have 100 to 500 tokens. A few times a minute, someone uploads a 15,000-token document. At an assumed 10,000 prompt tokens per second, reading it takes 1.5 seconds.

**3. Find the limit.** It isn't capacity. Everyone shares one GPU, and a whole-prompt prefill blocks every running answer.

```mermaid
sequenceDiagram
    participant C as Chat user
    participant G as GPU
    participant D as Document user
    G->>C: "The meeting is"
    D->>G: 15,000 tokens
    Note over G: Reading the document for 1.5 s
    Note over C: Frozen mid-sentence
    G->>D: First token
    G->>C: "on Tuesday"
```

**4. Fix.** Results for chat users, from `python labs/batching_sim.py documents`:

| Scheduler | Longest freeze | Chat first token, p99 | Document first token, median |
|---|---|---|---|
| Whole prompts | 3,611 ms | 2.81 s | 1.54 s |
| Chunks, budget 2,048 | 213 ms | 2.83 s | 1.72 s |
| Chunks, budget 512 | 59 ms | **3.22 s** | 1.86 s |
| Chunks of 512, short prompts first | 59 ms | **0.18 s** | 2.32 s |

Read the third row again. Chunking fixed the freezes, but new chats *still* wait three seconds for a first word, because they queue behind the document. **Two symptoms, two fixes:** chunking for freezes, ordering for the wait.

Depending on size:
1. Chunked prefill, already the default in vLLM where possible. Tune the budget.
2. Priority for short or interactive requests.
3. Separate server groups for chat and documents.
4. Separate prefill and decode GPUs, if you are large enough to justify it.

**5. The cost.** Documents start later: 2.32 s instead of 1.54 s. Strict short-first can also starve a document forever when chat is busy, so raise a request's priority as it waits.

**6. Prove it.** Maximum and p99 token gap **for chat only**. Mixed with documents, the numbers would hide it again.

## If they push further

**"Why not just use a bigger GPU?"** The freeze gets shorter, but it's still there, and a longer document brings it back.

**"When are separate groups a bad idea?"** At small scale. One group sits idle while the other is overloaded.
