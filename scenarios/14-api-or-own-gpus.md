# Scenario 14: should we run our own model?

**Product:** a growing company with a $5,000 monthly API bill.
**Lesson:** sometimes the best infrastructure decision is not to build any.

## The situation

A director reads that self-hosting is "10 times cheaper". Arjun has just learned all of this and is *very* keen.

**Arjun's first answer:** "Yes! Give me GPUs."

## Walk through it

**1. Clarify.** Why move? Cost, privacy, speed, control, or excitement? Each leads to a different answer.

**2. Count.** All prices here are placeholders. Use current ones.

```
API:       $0.50 per million tokens (average of input and output)
           $5,000 ÷ $0.50 = 10 billion tokens a month

Own GPUs:  2 GPUs, so one can fail, at $2.50 an hour × 730 hours = $3,650
           Engineer time, part of one person                     = $5,000
           Total                                                 = $8,650 a month

Break-even: $8,650 ÷ $0.50 = 17.3 billion tokens a month
```

At 10 billion, the API is cheaper. **Engineer time costs more than the GPUs**, and it's the line people leave out.

**3. Find the limit.** Usage. At an assumed 10,000 tokens per second, two GPUs could process 52.6 billion tokens a month. At 10 billion they'd be 19% busy. You'd pay mostly for idle time.

**4. Decide.**

```mermaid
flowchart TD
    A{"Rules forbid sending<br/>data to a provider?"} -->|yes| P["Private cloud offering<br/>or self-host"]
    A -->|no| B{"Does an open model pass<br/>your quality tests?"}
    B -->|no| API["Stay on the API"]
    B -->|yes| C{"Large, steady volume,<br/>above break-even?"}
    C -->|no| API2["Stay on the API,<br/>cut wasted tokens"]
    C -->|yes| D{"People to run it,<br/>day and night?"}
    D -->|no| H["Hosted open model"]
    D -->|yes| S["Self-host the steady part,<br/>API for peaks"]
```

Here: stay on the API and remove waste first ([Scenario 10](10-bill-doubled.md)). Put a thin layer between your app and the provider so you can switch later. Look again as volume nears break-even.

**5. The cost.** You depend on the provider's prices, limits and model retirements. Keep a test set ready so that you can switch with confidence.

**6. Prove it.** Before any migration: one rented GPU, one week, copied real traffic. Compare quality, p99 speed and cost per *successful* answer.

## If they push further

**"Traffic grows ten times."** 100 billion tokens is above break-even and needs about 4 GPUs at full load, so perhaps 6 or more in practice. Now self-hosting deserves a serious trial. Engineer time grows too.

**"Isn't saying 'stay on the API' a weak answer in an inference interview?"** No. Knowing when *not* to use your speciality is the mark of someone who can be trusted with the budget.
