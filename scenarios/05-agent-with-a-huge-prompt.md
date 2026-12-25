# Scenario 5: the helper who re-reads the manual every time

**The app:** a customer support agent with a 6,000-token instruction manual.
**What you'll learn:** the *order* of your prompt can make it fast or slow.

## What happened

Every call takes seconds to start, even though the answers are short. Arjun turned on "prefix caching", which is supposed to save the AI from reading the same thing twice. It's been useful exactly **0%** of the time.

**Arjun's first answer:** "Caching doesn't work. We need a faster model."

*Stop here. Why would it be zero?*

## Let's work it out

![With the clock at the top of the prompt, the manual is read again every time. With the clock at the bottom, it is already read.](../images/10-clock-on-top.png)

**What are we really asking?** It's slow to start, then quick. So the problem is *reading*, or waiting in line.

**How much work is it?** About 6,300 tokens go in. 6,000 of those, 95%, are the exact same manual every time. Imagine a worker who reads the whole company handbook before answering each phone call.

**What runs out first?** The GPU's reading time, spent on the same pages. So why isn't the saved copy used? Look at the first line of the prompt:

```
Current time: 2025-03-14 14:03:22.418     ← different every time!
You are a support agent for...
```

There it is. Saved notes only work if the beginning matches **from the very first word**. The clock changes, so the AI thinks it's a brand new document.

```mermaid
flowchart TD
    subgraph before["Before: nothing reused"]
        A1["Clock<br/>always different"] --> A2["Manual<br/>read again"] --> A3["Tools<br/>read again"] --> A4["Question"]
    end
    subgraph after["After: about 95% reused"]
        B1["Manual<br/>already read"] --> B2["Tools<br/>already read"] --> B3["Clock and<br/>question"]
    end
```

**What's the cheapest fix?** Move one line. Put the things that never change first, and the things that always change last. From the simulator (`python labs/batching_sim.py prefix`):

| | Usual wait for first word | Unlucky wait |
|---|---|---|
| Reads the manual every time | 12.42 s | 28.16 s |
| Manual already read | 0.04 s | 0.08 s |

Free fix, enormous difference. But don't go around promising "300 times faster!" Here's what really happened: the manual takes about 0.6 seconds to read. That was just enough to make work arrive faster than it got done, so **a line built up**. Take away the reading and the line disappears. On a quiet day, you'd only save the 0.6 seconds.

Other sneaky things that break it: tools listed in a different order each time, the person's name near the top, editing older messages.

**What do we give up?** Moving things around can slightly change how the AI behaves, so test it. And the saved notes take up some space.

**How will we know it worked?** The "how often did we reuse notes" number goes from 0% to something high.

## If they keep asking

**"You have 8 servers and people go to any of them. Does it still work?"** For the manual, yes. Each server reads it once, and then they all have it. For *one person's chat history*, no. That's only on the server they used last. So send them back there, unless it's swamped.

**"The agent makes 10 calls for one question."** Each call sends everything again, so it adds up fast. Reusing notes helps. Fewer calls helps more. See [Scenario 10](10-bill-doubled.md).

**"Can two customers share saved notes?"** Share the public manual, sure. Not private things. A very fast reply can hint that somebody else already sent the same text.
