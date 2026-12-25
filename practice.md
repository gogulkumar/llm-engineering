# Practice questions

Take five minutes each, speaking aloud, before opening the answer. Use the [six steps](00-the-method.md).

Score yourself out of 6: did you **clarify**, **count**, **name the limit**, **start with the cheapest fix**, **state its cost**, and **say how you'd prove it**? Most people skip the last two.

### 1. A colleague wants to reserve the full 128,000-token context for every request on an 8B model. What do you say?
<details><summary>Answer</summary>

At 128 KiB per token that's 16.8 GB each, so an 80 GB GPU serves three people. Use paging to hold only what is used, and set a lower maximum based on real lengths. **Cost:** some long requests are refused. **Proof:** the actual length distribution and KV usage.
</details>

### 2. Time to first token doubled overnight. Traffic and prompt lengths are unchanged.
<details><summary>Answer</summary>

Suspect the prefix cache hit rate. Did somebody deploy a prompt with a timestamp or user name near the top, or change routing? Check hits ÷ queries around the deployment, then queue time. **Proof:** roll back the prompt and see whether it recovers.
</details>

### 3. You enable speculative decoding. It's faster in testing and slower in production.
<details><summary>Answer</summary>

Testing had one user. In production, full batches already use the spare compute, so rejected guesses take work away from others. The draft may also guess poorly on real text, so check the acceptance rate. Enable it only at low load, or on a separate low-latency group.
</details>

### 4. A model has 60 layers, 4 KV heads, head size 128, and 16-bit values. How much KV cache do 100 conversations of 8,000 tokens need?
<details><summary>Answer</summary>

`2 × 60 × 4 × 128 × 2 = 122,880` bytes per token. × 8,000 = 0.98 GB each. × 100 = **98 GB**. That's more than one 80 GB GPU before counting weights.
</details>

### 5. Traffic is 20 requests per second and each takes 6 seconds. You speed answers up to 4 seconds. What changes?
<details><summary>Answer</summary>

Running at once falls from 120 to 80 by Little's law, freeing a third of the KV memory. **But ask how it got faster.** If you did it by using smaller batches, capacity per GPU may have dropped.
</details>

### 6. "Let's double the GPUs with tensor parallelism to serve twice the users." The model already fits on one.
<details><summary>Answer</summary>

Use replicas. They avoid communication costs, scale almost evenly, and fail independently. Tensor parallelism is for a model that doesn't fit or needs faster decode for each user. One exception to raise: two separate copies hold two sets of weights, while one split copy holds one set, leaving more KV room. That matters when weights fill most of the GPU.
</details>

### 7. Your load test shows perfect latency at 50 users. Production fails at the same average traffic.
<details><summary>Answer</summary>

It was probably a closed-loop test: pretend users wait for answers, so they slow down when the server does. Real traffic doesn't. It also arrives in bursts with varied lengths. Repeat with a fixed arrival rate, real lengths, and p99.
</details>

### 8. A PM asks for a 1,000,000-token context option. Your reply?
<details><summary>Answer</summary>

Clarify the job. On the 8B formula that's 131 GB of KV cache for one user, plus very long prefill (and that model doesn't support the length anyway). Ask whether retrieving relevant passages answers as well. If it's truly needed: a model designed for it, a separate server group, its own price, a limit on simultaneous use, and prefix caching for repeated questions on one document.
</details>

### 9. Every optimization is on. The system is still too slow and there's no budget.
<details><summary>Answer</summary>

Do less. Answer common questions from a cache, shorten outputs, send easy requests to a smaller model, move non-urgent work to quiet hours, and decide who gets refused at peak. Then show the business the remaining choice: speed, quality or money.
</details>

### 10. Design a coding assistant for 10,000 developers. (30 minutes)
<details><summary>What a strong answer covers</summary>

- **Splits it in two:** completion (tiny, instant, often abandoned) and agent chat (long, costly, repeated prefixes). They shouldn't share a server group.
- **Counts each:** requests per second, tokens in and out, peak working hours.
- **Completion:** small model, delay until typing pauses, cancel at once, tight latency target.
- **Agent:** stable prompt order, prefix caching, conversation routing, step limits, trimmed tool results.
- **Safety:** code from different companies never shares a cache.
- **Failure:** what a developer sees when it's overloaded. Completion can just stay silent.
- **Proof:** accepted suggestions and completed tasks, not only tokens per second.
</details>
