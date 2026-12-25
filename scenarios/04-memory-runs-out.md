# Scenario 4: answers stall as chats get longer

**The app:** a companion app. People talk to it for hours.
**What you'll learn:** the longer someone chats, the more they cost you.

## What happened

At lunch everything is fine. By 9 p.m., answers pause and the first word takes ten seconds. But the number of people is *the same* as at lunch. And the log keeps saying something like: *kicked someone out, not enough space*.

**Arjun's first answer:** "There must be a bug eating memory. Restart it every night."

*Stop here. Same number of people, so what changed?*

## Let's work it out

![At lunch 426 chats fit on the desk. By 9 p.m. the notes have piled up and only 21 fit.](../images/09-desk-fills.png)

**What are we really asking?** What's different at 9 p.m.? Not how many people. **How long they've been talking.**

**How much work is it?** The AI keeps notes on every word of every chat ([the KV cache](../concepts/02-memory-and-kv-cache.md)). Here's how many chats fit on one GPU:

| Average chat | Notes for each | How many fit |
|---|---|---|
| 1,000 tokens (lunch) | 0.13 GB | 426 |
| 5,000 tokens | 0.66 GB | 85 |
| 20,000 tokens (9 p.m.) | 2.6 GB | 21 |

From 426 down to 21. Same people, much bigger piles of notes.

**What runs out first?** Desk space. The server lets people in while their notes are small. Then the notes grow. When the desk is full, someone's notes go in the bin, and that chat has to be read all over again later. That re-reading eats up time too.

```mermaid
stateDiagram-v2
    [*] --> Waiting
    Waiting --> Writing: there's space
    Writing --> KickedOut: desk is full
    KickedOut --> Waiting: start reading again
    Writing --> Done
    Done --> [*]
```

**What's the cheapest fix?** This one sounds backwards: **let fewer people in at once.** From the simulator (`python labs/batching_sim.py memory`):

| Most people at once | Times someone got kicked out | Longest freeze | Usual wait for first word | Words per second |
|---|---|---|---|---|
| 64 | 90 | 1.08 s | 9.57 s | 1,616 |
| 28 | 0 | 0.06 s | 7.93 s | 1,731 |

Fewer people at once, and *everything* got better. Why? With 64, the helper keeps binning notes and starting again. It's busy all day, but a lot of that is doing the same work twice.

Be honest about it, though: 8 seconds is still too long. This GPU just has too much to do. We stopped the waste. We didn't make the GPU bigger. So next:

1. **Shorten old chats.** Keep recent messages, sum up the older ones.
2. **Free up space.** Use a smaller version of the model, and check it's still good.
3. **Add GPUs.**

**What do we give up?** Summaries forget things. And in a companion app, remembering your sister's name *is* the whole point. So save important facts separately. Also, don't redo the summary with every message. Each time you do, the beginning of the chat changes and your saved notes are useless.

**How will we know it worked?** Almost nobody gets kicked out, and 9 p.m. feels like lunch.

## If they keep asking

**"Can't we move the notes somewhere cheaper?"** Yes, for people who've gone quiet. For someone getting an answer right now, no. The AI needs those notes for every single word.

**"Is this the same as an 'out of memory' crash?"** No. Kicking people out is the server *coping*. A crash usually means something else grabbed the space, like another program on the same GPU.
