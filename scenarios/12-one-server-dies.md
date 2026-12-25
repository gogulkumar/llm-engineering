# Scenario 12: one server dies and takes the rest with it

**Product:** a customer-facing assistant on 10 servers.
**Lesson:** the failure is small. The reaction to it is what causes the outage.

## The situation

One server of ten has a GPU fault. Losing 10% should be survivable. Four minutes later, all ten are failing.

**Arjun's first answer:** "But we had nine left!"

## Walk through it

**1. Clarify.** How busy were they before? 85%.

**2. Count.**

```
10 servers at 85% → 9 servers at 94%
Relative wait (busy ÷ idle):  5.7 → 17, about three times longer
```

Slower answers pass the client's timeout. Clients retry. With just 20% of requests retried: `94% × 1.2 = 113%`. Over 100%, the queue can only grow.

**3. Find the limit.** Queueing, driven by a loop:

```mermaid
flowchart LR
    A["One server lost"] --> B["Others busier"]
    B --> C["Answers slower"]
    C --> D["Clients time out"]
    D --> E["Clients retry"]
    E --> B
    A --> F["Its cached prefixes are gone"]
    F --> G["More prefill<br/>on the others"]
    G --> B
```

There is an LLM-specific twist. The lost server held cached conversations. Those users arrive elsewhere with a *cold cache*, so each request costs more than before, exactly when capacity is lowest. And if the server keeps working on requests whose clients gave up, the retries add to that wasted work.

**4. Fix.** Break the loop in several places:
1. **Keep room for a failure.** To stay under 80% after losing one of ten, run at 72% or less.
2. **Limit retries:** a small total budget, random delays, one layer only.
3. **Cap queues** and refuse early.
4. **Cancel abandoned work.**
5. **Check health properly.** A server can answer "I'm alive" while its GPU is stuck. Test with a real one-token generation, with a generous time limit so that a *busy* server isn't removed as *dead*. That mistake causes this exact outage.
6. **Bring it back gently**, since it starts with an empty cache.

**5. The cost.** Running at 72% instead of 85% needs about 18% more servers. That's the price of surviving a failure.

**6. Prove it.** Switch off a server on purpose during a load test. If you never have, you don't know.

## If they push further

**"What about answers that were half-finished?"** Their state is lost. Either start again, or send the partial text to another server to continue from. If tools were called, make sure retrying can't book or charge twice.

**"Each replica is 8 GPUs with tensor parallelism?"** One bad GPU removes all 8. Larger groups mean bigger failures, so keep more spare.
