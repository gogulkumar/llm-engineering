# Scenario 15: the bot that made up a refund policy

**The app:** a help bot for an online shop.
**What you'll learn:** an AI doesn't know when it doesn't know. You have to give it a way to say so.

## What happened

A customer asks, "Can I return shoes I've already worn?" The bot says, "Of course! You have 90 days." It sounds friendly and sure of itself.

There is no such rule. The bot invented it. Now the customer wants their money back and has a screenshot.

**Arjun's first answer:** "I'll add a line to the prompt: *do not make things up*."

*Stop here. Would that work?*

## Let's work it out

![A bot answering from memory guesses 90 days. A bot answering from the shop's own page quotes the real rule, or says it doesn't know.](../images/27-makes-things-up.png)

**What are we really asking?** Why did it guess? Because that's what it does. An AI writes the words that *sound* most likely to come next. A 90-day return rule sounds very likely. The AI isn't lying. It just can't feel the difference between remembering and guessing.

So "don't make things up" is like telling someone "don't be wrong". They'd love to help. They don't know which part is wrong.

**How much of a problem is it?** Collect 100 real questions. Check two things separately: how many can be answered from the shop's own pages, and how many can't. Bots usually fall over on the second group, and people usually forget to test it.

**What runs out first?** Facts. The bot has nothing to look at.

**What's the cheapest fix?**

```mermaid
flowchart TD
    Q["Customer asks"] --> S["Look it up in<br/>the shop's own pages"]
    S --> F{"Found something<br/>that answers it?"}
    F -->|yes| A["Answer from that page,<br/>and show the link"]
    F -->|no| N["'I'm not sure.<br/>Let me get a person'"]
    A --> C{"Money or safety<br/>involved?"}
    C -->|yes| H["Use the exact rule,<br/>word for word"]
    C -->|no| D["Send it"]
```

1. **Give it the page.** Look up the real rule first and hand it over with the question. This is called **RAG** (retrieval-augmented generation). It's an open-book exam instead of a memory test.
2. **Let it say "I don't know".** Tell it clearly that this is a *good* answer, and show it an example.
3. **Make it show where the answer came from.** Then check that the page really says that. Bots can also quote a page that doesn't support them.
4. **Don't let it freestyle on money.** For refunds and prices, show the shop's exact words.

**What do we give up?** The bot will say "I'm not sure" more often, sometimes when it could have answered. If it does that too much, people stop using it. You have to find the balance.

**How will we know it worked?** Count three things: right answers, wrong answers, and "I don't know". A wrong answer should count as much worse than an "I don't know".

## If they keep asking

**"So with the page in front of it, it never makes things up?"** Less often, not never. It can misread the page or mix two pages together. That's why you still check.

**"Can't I just set the temperature to zero?"** That makes it less random. It doesn't make it right. It'll give you the same wrong answer every time.
