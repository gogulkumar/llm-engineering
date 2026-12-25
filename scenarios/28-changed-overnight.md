# Scenario 28: we didn't change anything!

**The app:** it sorts customer messages into "angry", "happy" and "question".
**What you'll learn:** when you rent a brain, the owner can swap it.

## What happened

On Tuesday everything's fine. On Wednesday half the messages are marked "angry". Nobody touched the code. Nobody touched the prompt.

**Arjun's first answer:** "It must be a bug. Let's read the code again." They read it for two days.

*Stop here. If you changed nothing, what changed?*

## Let's work it out

You always eat at the same place. Today the soup tastes different. You didn't change. They've got a new cook.

![The app used "latest", so when the AI company changed the model overnight the results changed too. With a fixed version, you choose when to switch.](../images/40-changed-overnight.png)

**What are we really asking?** What does the app depend on that *isn't yours*? The AI company's model. Arjun's code asked for the "latest" one. On Tuesday night, "latest" became a newer model. It's better at most things. It just has a different idea of what "angry" means.

(It isn't always the model, by the way. Also check whether your *customers* changed. Maybe there was an outage and they really are angry! Read twenty messages first. It takes five minutes.)

**What runs out first?** Your control over when things change.

**What's the cheapest fix?**

1. **Ask for an exact version**, if the company offers one. Usually it's a name with a date or number in it. Not "latest".
2. **Write down which version answered**, on every call. Then this mystery takes two minutes instead of two days.
3. **Run a small test every day.** Fifty messages whose answers you know. If the score drops, someone gets a message before your customers notice.
4. **Plan the switch.** Old versions get switched off in the end. Put the date in the calendar, test the new one early, and move a few customers first.

```mermaid
flowchart LR
    D["50 known messages,<br/>every day"] --> S{"Same score<br/>as usual?"}
    S -->|yes| O["All good"]
    S -->|no| C["Did the model change?<br/>Did the customers?<br/>Did we?"]
```

**What do we give up?** With a fixed version you don't get improvements automatically. You have to go and fetch them. That's a fair price for no surprises.

**How will we know it worked?** Next time a new model comes out, nothing happens to you until you decide.

## If they keep asking

**"The new model is better. Why did we get worse?"** Your prompt was shaped to fit the *old* one, like shoes that have taken the shape of your feet. New model, new fitting.

**"Should we be ready to switch to a different company?"** Yes, but don't fool yourself that it's one line of code. The code is easy. Getting the prompts right again is the work. Your test set is what makes it possible.
