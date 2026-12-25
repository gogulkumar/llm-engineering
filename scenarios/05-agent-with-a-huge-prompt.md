# Scenario 5: the agent that re-reads its manual every time

**Product:** a support agent with 6,000 tokens of instructions and tool descriptions.
**Lesson:** the order of your prompt is a performance decision.

## The situation

Each question triggers several model calls. Every call takes seconds to start, although answers are only about 100 tokens. Prefix caching is switched on. The hit rate is **0%**.

**Arjun's first answer:** "Caching doesn't work. We need a faster model."

## Walk through it

**1. Clarify.** Slow to start, quick once started. So it's prefill or queueing.

**2. Count.** About 6,300 tokens in, 100 out. 6,000 of those, or 95%, are identical every time.

**3. Find the limit.** Compute, spent re-reading the same text. Why no hits? The first line of the prompt:

```
Current time: 2025-03-14 14:03:22.418     ← different every call
You are a support agent for...
```

Caches match from the first token. The time changes, so nothing after it can match.

```mermaid
flowchart TD
    subgraph before["Before: 0% reused"]
        A1["Time<br/>changes"] --> A2["Instructions<br/>recomputed"] --> A3["Tools<br/>recomputed"] --> A4["Question"]
    end
    subgraph after["After: about 95% reused"]
        B1["Instructions<br/>cached"] --> B2["Tools<br/>cached"] --> B3["Conversation<br/>earlier turns cached"] --> B4["Time and<br/>new question"]
    end
```

**4. Fix.** Sort the prompt from *never changes* to *always changes*. From `python labs/batching_sim.py prefix`, at 1.5 calls per second:

| | First token, median | First token, p99 |
|---|---|---|
| Nothing cached | 12.42 s | 28.16 s |
| 6,000 tokens cached | 0.04 s | 0.08 s |

That gap is bigger than the saved reading time (about 0.6 s per call). Without the cache, work arrived slightly faster than the GPU could finish it, so a **queue** built up. Removing work removed the queue. Don't promise 300 times to anyone: at low traffic you would save only the 0.6 s.

Other things that silently break the match: tool lists in random order, JSON with unstable key order, a user's name near the top, editing old messages.

**5. The cost.** Instructions at the start and the time at the end may slightly change behaviour, so re-test. Cached prefixes also occupy memory.

**6. Prove it.** Prefix hits ÷ queries, and prefill time.

## If they push further

**"You have 8 servers. Does the cache still work with round robin?"** For the shared instructions, yes: each server warms up once and all then have them. For each *conversation's history*, no. That is on one server, so route conversations back to it unless it is overloaded.

**"The agent makes 10 calls per question. What then?"** History is re-sent every time, so input grows quickly with the number of steps. Caching reduces the cost. Fewer steps removes it. See [Scenario 10](10-bill-doubled.md).

**"Two customers share the cache. Safe?"** Timing could reveal that another customer sent the same text. Share only public parts, and separate customers with a cache salt.
