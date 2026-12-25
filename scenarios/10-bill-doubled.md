# Scenario 10: the bill doubled, the users didn't

**The app:** a research assistant that recently became an "agent". It takes several steps by itself.
**What you'll learn:** you don't pay per person. You pay per word.

## What happened

The finance team asks, "Why is the AI bill double last month's? We only got 3% more users." Nobody knows. All they have is one big number.

**Arjun's first answer:** "Switch to a cheaper model."

*Stop here. What would you want to know first?*

## Let's work it out

![An AI agent sends everything again at each of 10 steps: 85,000 tokens for one question, instead of 4,000.](../images/16-snowball.png)

**What are we really asking?** The bill is *how many calls* × *how much text in each* × *price*. Which one went up?

**How much work is it?** The new agent takes up to 10 steps for one question. The thing nobody noticed: at every step, it sends **everything so far, all over again**. It starts with 4,000 tokens and adds 1,000 each step.

It's like telling a friend a story, and starting again from the beginning each time you add a sentence.

```
4,000 + 5,000 + 6,000 + ... + 13,000 = 85,000 tokens
The old version, one call:               4,000 tokens
```

**21 times more**, for one question. So even if only 5 in every 100 questions use the agent, the total input about doubles. There's your bill.

**What runs out first?** Money, on text sent again and again by a few heavy questions. A cheaper model would make the answers worse for *everyone*, to fix a problem caused by 5%.

**What's the cheapest fix?** First find out where the money goes:

```mermaid
flowchart TD
    A["Bill went up"] --> B{"More calls?"}
    B -->|yes| B1["Retries? Stuck in a loop?<br/>Someone abusing it?"]
    B -->|no| C{"More text going in?"}
    C -->|yes| C1["Long chats, big documents,<br/>agent steps"]
    C -->|no| D{"More text coming out?"}
    D -->|yes| D1["Longer answers, or<br/>hidden 'thinking'"]
    D -->|no| E["Did the price change?<br/>Did caching stop working?"]
```

1. **Put a label on every call:** which feature, which step. Without this you're just guessing.
2. **Set a limit** on steps and text per question. If it's going in circles, stop it.
3. **Keep the beginning the same** each step, so the saved notes are used. Agents are perfect for this.
4. **Send less back.** The agent needs 5 lines from that file, not all 2,000.
5. **Use a small model for the small steps**, like choosing what to search for.

If you run your own GPUs, check something else first: are they sitting idle? You pay for those by the hour.

**What do we give up?** Some hard questions really do need 12 steps, and you'll cut them off at 10. Look at a few before you pick the limit.

**How will we know it worked?** Track the **cost of each *good* answer**. If a cheap setup gets it wrong and people ask three times, it isn't cheap.

## If they keep asking

**"Is the agent worth 21 times more?"** Great question, and it's not only yours to answer. Does it solve enough extra problems? Show the team what each solved problem costs, and decide together.

**"Words coming out cost more than words going in. Shouldn't we cut those?"** Look at the total, not the price tag. Here, far more goes in than comes out.
