# Scenario 25: "Let's train our own!"

**The company:** a bank that wants an AI that "knows our products".
**What you'll learn:** training teaches *how* to talk. It's a poor way to teach *facts*.

## What happened

The boss comes back from a conference. "We should fine-tune a model on our data!" It takes two months. The result sounds *exactly* like the bank. Lovely tone, all the right phrases. It also gets the interest rates wrong. Then the rates change, and it's even more wrong.

**Arjun's first answer:** "We need more training data."

*Stop here. What did they want it to learn?*

## Let's work it out

You're training a new waiter. *How to greet people and carry plates*: that takes practice. *Today's menu*: you don't make them memorise it for weeks. You hand them the menu.

![A new waiter learns manners through practice, but gets a menu for today's dishes. Fine-tuning is for manners. Looking things up is for facts.](../images/37-lets-fine-tune.png)

**What are we really asking?** Is the problem what it **knows**, or how it **behaves**?

| The complaint | What helps |
|---|---|
| "It doesn't know our products" | Let it look them up ([RAG](15-makes-things-up.md)) |
| "It has old information" | Look them up. Training would be out of date tomorrow |
| "It doesn't sound like us" | A better prompt with examples. Then maybe training |
| "It should always sort these into our 40 categories" | Training can be great at this |
| "The big AI does it well, but it costs too much" | Train a *small* one to copy it for this one job, if the big AI's terms allow it |

**What runs out first?** Time and patience. They spent two months on the wrong problem.

**What's the cheapest fix?** Go up the ladder one step at a time, and stop when it's good enough:

```mermaid
flowchart LR
    A["1. Clearer prompt<br/>an hour"] --> B["2. Add good examples<br/>an afternoon"]
    B --> C["3. Let it look<br/>things up<br/>days or weeks"]
    C --> D["4. Fine-tune<br/>weeks, and then<br/>forever after"]
```

"Forever after", because when a better base model comes out, you have to do it all again. And someone has to keep the training examples clean.

**What do we give up by not training?** Longer prompts, so each question costs a bit more. With millions of simple, identical jobs, training a small model can win.

**How will we know?** Before you train anything, make the test. If a good prompt with five examples scores 91 out of 100, is it worth two months to *maybe* get to 94? Sometimes yes. But now you're deciding with your eyes open.

## If they keep asking

**"How many examples do we need?"** Less than people think, if they're *good*. A few hundred careful ones can beat thousands of messy ones. The model copies your mistakes too.

**"Could we do both?"** Yes, and it's common. Train it for the manners, hand it the menu for the facts.
