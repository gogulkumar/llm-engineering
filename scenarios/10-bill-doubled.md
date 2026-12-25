# Scenario 10: the bill doubled, the users didn't

**Product:** a research assistant that recently became "agentic".
**Lesson:** you pay for tokens, not for users.

## The situation

Finance asks why the AI bill doubled in a month when users grew 3%. Nobody knows. The dashboard shows only a total.

**Arjun's first answer:** "Switch to a cheaper model."

## Walk through it

**1. Clarify.** Double *what*? Cost = requests × tokens per request × price. Which one moved?

**2. Count.** The new agent takes up to 10 steps. Each step re-sends everything so far. It starts at 4,000 tokens and adds 1,000 each step:

```
4,000 + 5,000 + 6,000 + ... + 13,000 = 85,000 input tokens
The old version used one call: 4,000
```

That's **21 times** the input for one question. If only 5% of questions use the agent, input roughly doubles: `0.95 × 1 + 0.05 × 21.25 ≈ 2.0`.

**3. Find the limit.** Repeated input in a few heavy requests. Cheaper tokens for everyone would hurt all users to fix 5% of questions.

```mermaid
flowchart TD
    A["Bill up"] --> B{"More requests?"}
    B -->|yes| B1["Retries? Loops?<br/>Background jobs? Abuse?"]
    B -->|no| C{"More input<br/>per request?"}
    C -->|yes| C1["History, documents,<br/>agent steps"]
    C -->|no| D{"More output<br/>per request?"}
    D -->|yes| D1["Longer answers,<br/>hidden reasoning tokens"]
    D -->|no| E["Price or model changed,<br/>cache hits fell"]
```

**4. Fix.**
1. **Label every call** with feature, user type, model and step. Without this, everything else is guessing.
2. **Set a budget** per question: maximum steps and tokens. Stop loops that make no progress.
3. **Keep the prompt start stable** so earlier steps are cached. This suits agents perfectly.
4. **Shrink tool results.** Return the 5 useful lines, not the 2,000-line file.
5. **Use a smaller model** for easy steps, such as choosing a search query.
6. **Self-hosting?** Then you pay for GPUs by the hour, so check *idle time* first.

**5. The cost.** A step limit cuts off some difficult questions that would have succeeded. Look at those before choosing it.

**6. Prove it.** **Cost per successful answer**, by feature. If a cheaper setup fails more and people ask again, it isn't cheaper.

## If they push further

**"Is the agent worth 21 times more?"** That's the right question, and it's for the product team: does it solve enough extra questions? Bring them the cost per success.

**"Output tokens cost more. Focus there?"** Follow the total, not the price per token. Here there is far more input.
