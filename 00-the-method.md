# How to answer a scary question

> **Interviewer:** "What happens when your app has 100,000 users at the same time?"
> **Arjun:** "We'd add more servers."
> **Interviewer:** "And if the AI model itself is the slow part?"
> **Arjun:** "..."

Arjun is good at his job. He builds nice apps using AI APIs. So what went wrong?

It wasn't a missing fact. It was that he jumped straight to an answer. It's like telling a doctor "my stomach hurts" and hearing "surgery!" You'd want a few questions first.

After the interview, Arjun calls his friend Maya, who runs AI systems for a living. She doesn't give him a list of words to learn. She gives him six questions to ask, every single time.

## The six questions

![Before, Arjun hears a tummy ache and shouts surgery. Maya asks six questions first.](images/02-surgery.png)

```mermaid
flowchart TD
    A["1. What are we really asking?"] --> B["2. How much work is it?"]
    B --> C["3. What runs out first?"]
    C --> D["4. What's the cheapest fix?"]
    D --> E["5. What do we give up?"]
    E --> F["6. How will we know it worked?"]
    F -->|"something else runs out next"| C
```

**1. What are we really asking?** "100,000 users" could mean 100,000 people with the app open. Or 100,000 people all waiting for an answer this second. Those are wildly different. So ask.

**2. How much work is it?** Do some rough maths. How many messages a second? How long are they? A rough number is fine. No number is not.

**3. What runs out first?** Something always does. Usually it's one of these:

| What runs out | What people notice |
|---|---|
| The limit your AI provider gives you | Error messages |
| Space on the GPU | Waiting, or answers that stop halfway |
| Speed at reading long prompts | A long wait before the first word |
| Speed at writing | Words that come out slowly |
| Room in the queue | Everything is slow at busy times |
| Money | Nothing, until the bill comes |

(A **GPU** is the chip that runs the AI model. It's fast and expensive.)

**4. What's the cheapest fix?** Go in this order:

1. **Do less work.** Shorter prompts. Don't redo what you've already done.
2. **Waste less.** Get more out of the GPU you already have.
3. **Buy more.** Only now.
4. **Say no to some people.** Better to serve most people well than everyone badly.

Buying comes late because it's slow, it costs a lot, and if you're wasting half your work, you're now paying to waste even more.

**5. What do we give up?** Every fix makes something else a bit worse. If you can't say what, you don't fully understand the fix yet.

**6. How will we know it worked?** Pick a number that should change. Then check it. After that, something new will be the slow part, so go round again.

## Arjun tries again

> "Do you mean 100,000 people with the app open, or 100,000 waiting for an answer right now?"
>
> "With the app open."
>
> "Okay. Say each sends one message a minute. That's about 1,667 messages a second. If an answer takes ten seconds, about 16,700 are being written at any moment. For a small model, just holding all those chats in memory takes about 79 GPUs. Reading all the prompts could take a lot more. So before we buy anything, I'd check how much of each prompt is the same every time..."

He's not done. But now every sentence gives the interviewer something to talk about. He finishes this answer in [Scenario 2](scenarios/02-hundred-thousand-users.md).

**Next:** [what happens when you press Enter](concepts/01-inside-one-call.md), or jump into [a scenario](README.md#the-disasters).
