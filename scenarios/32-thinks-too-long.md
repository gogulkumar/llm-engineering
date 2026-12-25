# Scenario 32: it thinks for a minute to say "yes"

**The app:** a shop assistant, just moved to a "reasoning" model.
**What you'll learn:** thinking costs time and money. Spend it on hard things.

## What happened

New models can "think" before they answer. Everyone says they're smarter. So Arjun switches everything over. Now someone asks, "Are you open on Sunday?" and the assistant thinks. For *one minute*. Then: "Yes."

**Arjun's first answer:** "But it scored higher on the test!"

*Stop here. Higher on what?*

## Let's work it out

You ask a colleague what time it is. They take out a whiteboard.

![An easy question to a thinking model takes 60 seconds of hidden thinking and 2 seconds of answer. Sending only hard questions to it cuts the writing by about 8 times.](../images/44-thinks-too-long.png)

**What are we really asking?** What is "thinking"? The model writes notes to itself first, and then the answer. You may not see those notes. But they're written one word at a time like everything else, and you normally **pay for them** too.

**How much work is it?** Say 3,000 tokens of thinking and 100 of answer, at 50 tokens a second:

```
Thinking: 3,000 ÷ 50 = 60 seconds
Answer:     100 ÷ 50 =  2 seconds
```

31 times more writing, for "yes".

**What runs out first?** The customer's patience, closely followed by the budget.

**What's the cheapest fix?** Not every question deserves a whiteboard.

```mermaid
flowchart TD
    Q["Question"] --> E{"What kind?"}
    E -->|"opening hours, order status"| L["Look it up.<br/>Barely any AI"]
    E -->|"normal question"| F["Quick model"]
    E -->|"'compare these three plans<br/>for my family'"| T["Thinking model"]
    F -->|"not sure, or<br/>the check failed"| T
```

1. **Sort the questions first.** If 9 in 10 are easy, the average drops from 3,100 tokens to 400. Nearly **8 times less**.
2. **Turn the thinking down.** Many models have a setting for how hard they think.
3. **Set a limit**, so that it can't think forever. But leave room for the answer, or it'll spend everything on thinking and say *nothing*.
4. **Show that something is happening.** "Comparing the three plans..." makes a wait feel much shorter.

**What do we give up?** The sorter will sometimes send a hard question to the quick model. So let the quick one pass it on.

**How will we know it worked?** Test *your* questions, with and without thinking. Where thinking doesn't change the score, switch it off. The famous tests are full of maths puzzles. Your shop isn't.

## If they keep asking

**"Can we show customers the thinking?"** Careful. It can be messy, or contain things they shouldn't see. And it isn't always the real reason for the answer. A short summary is better.

**"More thinking is always better on hard questions, right?"** Up to a point. After that it can talk itself out of a right answer. People do that too.
