# Scenario 2: 100,000 users, the interview question

**Product:** a chat assistant on a self-hosted Llama 3.1 8B.
**Lesson:** calculate *every* limit and plan around the largest.

## The situation

This is the question that beat Arjun. His first answer was "add more servers". How many? He didn't know. **That is the actual problem with the answer.** It isn't wrong, it's empty.

## Walk through it

**1. Clarify.** Suppose the interviewer agrees: 100,000 people with the app open, one message a minute each, 1,500 tokens in, 500 out, finished in 10 seconds.

**2. Count.**

```
100,000 ÷ 60                 ≈ 1,667 requests per second
1,667 × 10 seconds           ≈ 16,667 running at once
1,667 × 1,500 tokens in      = 2,500,000 prompt tokens per second
1,667 × 500 tokens out       ≈ 833,000 output tokens per second
```

**3. Find the limit.** Check memory *and* compute.

*Memory:* 2,000 tokens × 128 KiB = 0.26 GB each. An 80 GB GPU has about 56 GB for KV cache, so 213 fit. `16,667 ÷ 213` = **79 GPUs**.

*Compute:* assume one GPU can read 10,000 prompt tokens or write 10,000 output tokens per second. The two share the GPU, so add them: 250 + 84 = **334 GPUs**.

Stopping at memory would have left him short by a factor of four. (The 10,000 figures are assumptions. Getting real ones is the [capstone](../capstone.md).)

```mermaid
flowchart LR
    U["100,000 users"] --> R["1,667 requests/s"]
    R --> M["Memory limit<br/>79 GPUs"]
    R --> P["Compute limit<br/>334 GPUs"]
    M & P --> X["Plan around the larger:<br/>334"]
    X --> Y["70% of prompt tokens reused:<br/>159"]
    Y --> Z["Add spare capacity:<br/>about 230 at 70% busy"]
```

**4. Fix, cheapest first.** Prefill is three quarters of the compute, so attack that. In chat, most of each prompt is the system prompt plus history that was already processed. If 70% is reused from cache, compute drops from 334 to **159 GPUs**. That one change saves 175 GPUs. Buying first would have locked in the waste.

Next: shorter answers, a smaller model for easy messages, better batching. *Then* replicas.

Run it yourself:

```bash
python labs/capacity.py
python labs/capacity.py --cache-hit 0.7
```

**5. The cost.** Reuse needs conversations routed back to the same server, which makes load less even. And 159 GPUs at 100% busy would have terrible queues, so running at 70% means about 230.

**6. Prove it.** Benchmark one GPU with realistic lengths. Replace the assumptions. Watch prefix hit rate, p99 first-token time and queue length.

## The answer in one minute

> "I'd first separate open sessions from running requests. At one message a minute it's about 1,700 requests a second and 17,000 running. On an 8B model, KV memory needs about 80 GPUs, but I'd expect prompt processing to be the tighter limit, perhaps 330 at speeds I'd want to measure. So my first step is prefix caching with session-aware routing, which could halve that. Then continuous batching with chunked prefill for smooth streaming, replicas sized to about 70% busy, and token limits with load shedding for spikes. I'd validate on one GPU before ordering anything."

## If they push further

**"Now they send 128,000-token documents."** One such request needs 16.8 GB, so three fit per GPU. It's a different system: see [Scenario 3](03-long-documents-freeze-chat.md).

**"Answers must take 5 seconds, not 10."** Fewer run at once, so memory need halves. But each user needs double the token speed, so batches must be smaller. Compute per GPU gets worse.

**"What if all 100,000 press Enter together?"** Average arithmetic no longer applies. That is [Scenario 6](06-traffic-spike.md).
