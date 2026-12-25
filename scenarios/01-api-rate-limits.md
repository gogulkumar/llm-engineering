# Scenario 1: the app that worked until people used it

**Product:** a study helper built on a provider's API. No GPUs of its own.
**Lesson:** you can hit an inference limit without owning any hardware.

## The situation

Arjun's app gets shared in a large student group. By evening there are 300 active students, and most see "Something went wrong." The logs are full of **HTTP 429: too many requests**.

**Arjun's first answer:** "Retry when it fails." He adds three instant retries. It gets worse.

## Walk through it

**1. Clarify.** Which limit? Providers usually set several: requests per minute, input tokens per minute, output tokens per minute. The error or response headers usually say which.

**2. Count.** Suppose the limit is 500,000 input tokens a minute. Each call carries about 6,000 tokens, because the app sends the entire chat history plus a whole textbook chapter.

```
500,000 ÷ 6,000 ≈ 83 calls per minute allowed
300 students × 1 question a minute = 300 calls needed
```

He needs 3.6 times his limit.

**3. Find the limit.** Tokens per minute, not servers. More web servers would only hit the limit faster. Instant retries add calls that will also fail.

**4. Fix, cheapest first.**

```mermaid
flowchart TD
    Q["Student question"] --> C{"Same question,<br/>same material,<br/>answered before?"}
    C -->|yes| A["Return saved answer"]
    C -->|no| T["Trim: relevant passages<br/>and recent turns only"]
    T --> D{"Simple question?"}
    D -->|yes| S["Smaller model<br/>separate limit"]
    D -->|no| B{"Token budget left<br/>this minute?"}
    B -->|yes| L["Large model"]
    B -->|no| W["Short queue,<br/>show the wait"]
    W --> B
```

- Trim from 6,000 to 2,500 tokens: 300 × 2,500 = 750,000 a minute. Better, still over.
- Send 40% of questions to a smaller model with its own limit: 180 × 2,500 = **450,000**. Under the limit, at 90%.
- 90% is too tight ([Concept 6](../concepts/06-queues-and-latency.md)), so also reuse saved answers, use the provider's prompt caching, and request a higher limit. Check whether cached tokens count towards your limit, because providers differ.
- Retry only after the wait the provider asks for, with a random delay and a small cap.

**5. The cost.** Trimming can drop the passage that mattered. Routing can send a hard question to the weak model. Both need checking against real questions.

**6. Prove it.** Watch input tokens per minute against the limit, the 429 rate, and answer quality on a fixed question set.

## If they push further

**"Why not use several API keys?"** Limits usually apply to the organization, not the key. Creating accounts to dodge limits may also break the terms.

**"What if the provider goes down?"** Have a second model tested in advance. Prompts don't transfer perfectly, so an untested fallback is only a hope.

**"One student uses 40% of the budget?"** Add token limits per user. The shared limit makes one heavy user everyone's problem.
