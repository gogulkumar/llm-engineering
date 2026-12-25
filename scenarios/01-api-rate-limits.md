# Scenario 1: the app that worked until people used it

**The app:** a study helper that uses a company's AI through its API. Arjun owns no GPUs.
**What you'll learn:** you can run out of AI even if you don't own any.

## What happened

![300 students try to get through a door that only lets in 83 a minute.](../images/05-too-many-students.png)

Arjun's app gets shared in a big student group. By evening 300 students are using it, and most of them see "Something went wrong". Behind the scenes it's the same error again and again: **429, too many requests**. The AI company is saying "slow down".

**Arjun's first answer:** "If it fails, just try again." He makes the app retry three times, instantly. It gets worse.

*Stop here. What would you do? Write it down.*

## Let's work it out

**What are we really asking?** Which limit did he hit? AI companies usually have a few: how many messages a minute, how much text goes in, how much comes out. The error message normally tells you which one.

**How much work is it?** Say his limit is 500,000 tokens of input a minute. (Tokens are bits of words.) Each question sends about 6,000 tokens, because the app sends the whole chat *plus* a whole textbook chapter. Every time.

```
500,000 ÷ 6,000 ≈ 83 questions a minute allowed
300 students asking once a minute = 300 questions a minute needed
```

He needs 3.6 times more than he has.

**What runs out first?** The amount of text he's allowed to send. Not his servers. More servers would just hit the same wall faster. And retrying instantly is like calling someone who said "I'm busy" three more times in a row.

**What's the cheapest fix?**

![Sending the whole chapter is far over the limit. Sending only the useful parts is closer. Moving easy questions to a small AI fits.](../images/06-send-less.png)

```mermaid
flowchart TD
    Q["Student asks something"] --> C{"Already answered<br/>this exact thing?"}
    C -->|yes| A["Show the saved answer"]
    C -->|no| T["Send only the useful<br/>parts of the chapter"]
    T --> D{"Easy question?"}
    D -->|yes| S["Small AI model<br/>with its own limit"]
    D -->|no| B{"Any limit left<br/>this minute?"}
    B -->|yes| L["Big AI model"]
    B -->|no| W["Wait in a short line,<br/>and tell the student"]
    W --> B
```

- **Send less.** From 6,000 tokens down to 2,500. Now 300 students need 750,000 a minute. Better, but still too much.
- **Send easy questions to a smaller model.** If that's 40% of them, the big model gets 180 questions: **450,000** a minute. It fits!
- But only just. That's 90% full, and [90% already feels bad](../concepts/06-queues-and-latency.md). So also save answers to common questions, use the company's own prompt caching if it has it, and ask for a higher limit.
- **Retry politely.** Wait as long as they tell you to, plus a little random extra. Give up after a few tries.

**What do we give up?** Cut too much text and you may cut the part that had the answer. And sometimes the small model will get a hard question. Test both with real student questions.

**How will we know it worked?** Fewer 429 errors, text per minute well under the limit, and answers that are still good.

## If they keep asking

**"Why not just use several API keys?"** The limit is usually for your whole account, not each key. And making extra accounts to get around it may break their rules.

**"What if the AI company goes down?"** Have a second one ready, and test it *before* you need it. The same prompt can behave differently on another model.

**"One student uses 40% of everything."** Give each student their own limit. Otherwise one heavy user ruins it for everyone.
