# Scenario 13: twice as fast, and quietly wrong

**The app:** you ask a question in plain English, and it writes the database query (SQL) for you.
**What you'll learn:** everyone notices speed. Nobody notices wrong answers, until it's too late.

## What happened

Arjun switches to a much smaller version of the model, on new software. Twice as fast! High fives all round. Three weeks later a customer calls: "Our reports have been wrong all month."

**Arjun's first answer:** "But I tried ten questions. They all looked fine."

*Stop here. Is ten enough?*

## Let's work it out

![Ten questions all look fine. Three hundred questions show 24 wrong answers.](../images/19-ten-questions.png)

**What are we really asking?** What changed? *Two* things at once: the model size and the software. So now there are two suspects. That was the first mistake.

**How much work is it?** Say it used to get 4 in 100 wrong, and now it's 8 in 100. Twice as bad! What's the chance that ten test questions show no mistake at all? About **43%**. Nearly a coin flip.

So "I tried ten and they looked fine" tells you almost nothing. You need hundreds of questions, and the *same* ones on the old and the new version.

**What runs out first?** Trust. And don't blame the smaller model straight away. Check the boring things first, because they're common and easy to fix:

| Could it be... | How to check |
|---|---|
| The message gets wrapped a bit differently before the AI sees it | Compare exactly what each version receives |
| Different default settings | Set every one yourself |
| Long messages quietly get cut off | Count what goes in |
| The smaller model really is worse | Run the *full-size* model on the *new* software. If that's fine, it's the model |

**What's the cheapest fix?** Make it hard to ship something bad:

```mermaid
flowchart TD
    C["Change ONE thing"] --> O["Same questions,<br/>old and new"]
    O -->|worse| X["Don't ship it"]
    O -->|"just as good"| S["Run it quietly on real questions.<br/>Users don't see it"]
    S --> K["Give it to a few people"]
    K -->|"something's off"| X
    K -->|good| A["Give it to everyone"]
    A --> M["Keep checking"]
```

For this app there's a beautiful test: **run both queries and see if you get the same data.** No opinions needed. Look for a test like that in your own app.

And if the smaller model really is the problem? Try a slightly bigger version, or send only the hard questions to the full-size one.

**What do we give up?** Each release takes a few hours or days longer. Compare that with three weeks of wrong reports.

**How will we know it worked?** It's faster *and* just as correct. Check each *type* of question too. The average can look fine while every complicated question is broken.

## If they keep asking

**"The same question gives slightly different wording each time, even with randomness turned off. Is that a bug?"** Often it isn't. Tiny rounding differences can tip the AI from one word to another. Ask "is it right?", not "is it identical?"

**"Guessing ahead doesn't change the answers. Do I still test it?"** Yes. On paper it doesn't. But software has bugs, and some versions cut corners on purpose.
