# 1. What happens when you press Enter

Arjun has called AI APIs thousands of times. Maya asks him, "So what happens after you hit send?"

"The model... thinks?"

Close enough to be friendly. Not close enough to fix anything.

## Picture a helper at a desk

![A robot helper at a desk. A big rulebook is the AI model, a pile of yellow notes is the chat, and the desk is the GPU memory.](../images/03-desk.png)

This picture will stay with us for the whole course.

- **The desk** is the GPU's memory. It has a fixed size.
- **A huge rulebook** sits on the desk. That's the AI model. It takes up a lot of the desk.
- **The helper** reads your message, then writes a reply, one word at a time.
- **Before writing each word, the helper flips through the whole rulebook.** Yes, every word. That's really how it works for most models.

## Your message's journey

```mermaid
sequenceDiagram
    participant U as You
    participant G as Front door
    participant S as Queue
    participant P as GPU
    U->>G: "Sum up this contract..."
    G->>G: Who are you? Over your limit?
    G->>S: Get in line
    Note over S: Wait for space
    S->>P: Your turn
    P->>P: Read the whole message
    P-->>U: First word appears
    loop One word at a time
        P->>P: Write the next word
        P-->>U: Show it
    end
    P->>S: Done, space is free
```

The model doesn't quite work in words. It works in **tokens**, which are bits of words. 1,000 tokens is about 750 English words.

## Reading and writing are two different jobs

![Reading takes in all the words at once. Writing goes one word at a time.](../images/04-read-write.png)

**Reading** your message is fast for its size, because the helper can look at all the words at once. The proper name is **prefill**.

**Writing** the answer is slow, because each word depends on the one before. You can't write word 10 before word 9. The proper name is **decode**.

| | Reading (prefill) | Writing (decode) |
|---|---|---|
| How | Everything at once | One word at a time |
| What slows it down | How fast the GPU can do maths | How fast the GPU can flip through the rulebook |
| What you notice | A wait before the first word | How fast words appear after that |
| What makes it worse | Long messages | Big models, long answers |

So when someone says "the AI is slow", ask this first: **is it slow to start, or slow once it's going?** Those are two different problems with two different fixes.

## A speed limit you can work out yourself

Take a small model called Llama 3.1 8B. Its rulebook is about 16 GB. A strong GPU, the H100, can read about 3,350 GB a second from its memory. That speed is called **memory bandwidth**.

One word means one trip through the rulebook. So:

```
3,350 ÷ 16 ≈ 209 words (tokens) a second, at the very best, for one person
```

Real life is slower. But then how do companies get *thousands* a second from one GPU?

Simple trick: flip through the rulebook **once**, and write the next word for **many people** during that one trip. That's [batching](03-batching.md).

## The words people use for speed

You'll hear these all the time:

- **TTFT** (time to first token): how long until the first word shows up.
- **ITL** (inter-token latency): the gap between one word and the next.
- **TPOT** (time per output token): the average of those gaps. An average can hide a sudden freeze. ITL shows it.
- **Throughput:** total words per second, for everyone added together.
- **p99:** 99 out of 100 people got at least this speed. It tells you about the unlucky ones. An average hides them.
- **Goodput:** how many people a second got an answer *fast enough to be useful*. An answer that comes after the person has left doesn't count.

## Quick check

**Why is a long answer slower than a long question?** The question is read all at once. The answer is written one word at a time.

**You send 20,000 tokens and want a one-word answer. It's slow. Would faster writing help?** No. Nearly all the time goes on reading, or on waiting in line.

**Next:** [the desk fills up](02-memory-and-kv-cache.md)
