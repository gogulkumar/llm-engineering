# The method: from a scary question to an engineering answer

> **Interviewer:** "What happens when your application has 100,000 concurrent users?"
> **Arjun:** "We'd add more servers."
> **Interviewer:** "And when inference is the bottleneck?"
> **Arjun:** "..."

Arjun builds good products on LLM APIs. The interview didn't fail because he lacked a fact. It failed because "add more servers" skips every step between the question and the answer: how much work is there, what runs out first, and what would make it last longer?

After the interview, Arjun asks Maya, who runs inference systems, for help. She doesn't hand him a list of terms. She gives him six steps and says: "Use these on every problem. The terms will arrive when you need them."

## The six steps

```mermaid
flowchart TD
    A["1. Clarify<br/>What does the question really mean?"] --> B["2. Count<br/>Requests, tokens, seconds"]
    B --> C["3. Find the limit<br/>What runs out first?"]
    C --> D["4. Fix the cheapest way<br/>Less work, then better use, then more hardware"]
    D --> E["5. Say the cost<br/>What gets worse?"]
    E --> F["6. Prove it<br/>Which number should move?"]
    F -->|"a new limit appears"| C
```

**1. Clarify.** "Concurrent users" might mean people with a tab open or answers being generated right now. Those can differ by 100 times. Also ask what "good" means: how fast must the first word appear, and how much may it cost?

**2. Count.** Turn users into requests per second, tokens per request, and requests running at once. Rough numbers are fine. No numbers is not.

**3. Find the limit.** Something always runs out first. For LLM serving it is nearly always one of these:

| What runs out | What users see | Typical cause |
|---|---|---|
| Your provider's rate limit | Errors (HTTP 429) | Too many tokens per minute |
| GPU memory | Waiting, or answers that pause midway | Too many or too long conversations held at once |
| GPU compute | Slow first word | Too many prompt tokens to read |
| Memory bandwidth | Slow word-by-word speed | Large model, or too many answers sharing one GPU |
| Time in the queue | Everything slow at busy times | Arriving work exceeds capacity |
| Money | Nothing, until the bill comes | Wasted tokens, idle GPUs |

**4. Fix it in this order.** Hardware comes last because it is the slowest and most expensive fix, and it multiplies any waste you already have.

1. **Do less work:** shorter prompts, reused prefixes, shorter answers, a smaller model.
2. **Use the hardware better:** batching, paging, quantization, scheduling.
3. **Add hardware:** more copies, then splitting a model across GPUs.
4. **Refuse work on purpose:** limits and priorities, so that some users are served well instead of everyone badly.

**5. Say the cost.** Every fix makes something worse. If you can't name what, you don't understand the fix yet.

**6. Prove it.** Name the measurement that should move and by roughly how much. Then look for the next limit, because removing one always exposes another.

## Arjun tries again

> "First, do you mean 100,000 people with the app open, or 100,000 answers generating at once?"
>
> "Say people with the app open."
>
> "Then I'll assume one message a minute each. That's about 1,667 requests a second. If an answer takes ten seconds, about 16,700 are running at any moment. On an 8B model, memory alone needs about 79 GPUs, and processing the prompts may need several times that. So before buying anything, I'd check how much of each prompt is repeated..."

He hasn't solved it yet. But every sentence gives the interviewer something real to push on. [Scenario 2](scenarios/02-hundred-thousand-users.md) finishes this answer. The other 13 scenarios use the same six steps on completely different problems.

**Next:** [Concept 1: what happens inside one call](concepts/01-inside-one-call.md), or go straight to [a scenario](README.md#the-scenarios).
