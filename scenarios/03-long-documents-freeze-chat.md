# Scenario 3: one long document freezes everyone's chat

**The app:** an office assistant. Some people chat, others upload long documents.
**What you'll learn:** one person's big job can ruin everyone else's small one.

## What happened

People complain: "It stops in the middle of a sentence for a few seconds, then carries on." But the average speed looks great. The server isn't even busy. And when Arjun tests it himself, it works perfectly.

**Arjun's first answer:** "It must be their Wi-Fi."

*Stop here. What's your guess?*

## Let's work it out

![Before, a long document freezes someone's chat for up to 3.6 seconds. After, the document is read in small bites between words.](../images/07-freeze.png)

**What are we really asking?** Does it stop *before* the first word, or *in the middle*? In the middle. That's a big clue. Something interrupts the AI while it's writing.

**How much work is it?** A normal chat message is 100 to 500 tokens. But a few times a minute, someone uploads a 15,000-token document. If the GPU reads 10,000 tokens a second, that's a second and a half of reading.

**What runs out first?** Nothing, really. There's plenty of GPU. But everyone shares one helper, and while the helper reads that document, nobody else gets a word.

```mermaid
sequenceDiagram
    participant C as Person chatting
    participant G as GPU
    participant D as Person with document
    G->>C: "The meeting is"
    D->>G: Here's a 15,000-token document
    Note over G: Busy reading
    Note over C: Frozen!
    G->>D: First word
    G->>C: "on Tuesday"
```

**What's the cheapest fix?** Read the document in small bites, and give everyone a word between bites (**chunked prefill**). I tried it in the simulator (`python labs/batching_sim.py documents`). These are the numbers for the people *chatting*:

| How we do it | Longest freeze | Unlucky wait for first word | Document's own wait |
|---|---|---|---|
| Read it all in one go | 3.6 s | 2.81 s | 1.54 s |
| Big bites | 0.21 s | 2.83 s | 1.72 s |
| Small bites | 0.06 s | **3.22 s** | 1.86 s |
| Small bites, short messages first | 0.06 s | **0.18 s** | 2.32 s |

Look closely at the third row, because almost everyone misses this. The freezing is gone. But a *new* person saying "hi" still waits three seconds. Why? They're standing in line behind the document.

So there were **two problems all along**: freezing in the middle, and waiting at the start. Small bites fix the first. Letting short messages go first fixes the second, just like an express lane at the supermarket.

![First come first served leaves short messages stuck behind a 15,000-token document. Letting small ones go first cuts the wait to 0.18 seconds.](../images/08-express-lane.png)

If you grow bigger, you can give documents their own GPUs. Bigger still, have one team that reads and another that writes.

**What do we give up?** The document person waits longer: 2.3 seconds instead of 1.5. And if short messages *always* go first, a document might wait forever on a busy day. So move things up the line the longer they've waited.

**How will we know it worked?** Look at the longest freeze **for chat people only**. If you mix everyone together, the problem hides again. That's how Arjun missed it.

## If they keep asking

**"Just buy a faster GPU?"** The freeze gets shorter. Then someone uploads a longer document and you're back where you started.

**"Why not always keep them on separate GPUs?"** If you're small, it's wasteful. One sits bored while the other is swamped.
