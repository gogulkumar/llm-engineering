# 3. Helping many people at once: batching

Arjun's first server helps one person at a time. The helper flips through the entire rulebook to write one word for one person.

"You're driving a bus with one passenger," says Maya.

## First try: fill the bus

Take several people together. One flip through the rulebook, and everyone gets their next word. That's **static batching**.

The problem: nobody new can get on until the *longest* trip is over. Someone wanted a two-word answer? They're done, but their seat stays empty while the person next to them gets an essay.

## Better: get on and off at every stop

![In the old way, people wait outside a bus with empty seats. In the new way, anyone can hop on or off at every stop.](../images/22-batching-bus.png)

After every single word, check: is anyone finished? Let them off. Is anyone waiting? Let them on. That's **continuous batching**. NVIDIA calls it *in-flight batching*. Same thing.

```text
One GPU with two seats. Each letter is one step of work for that person.

step                1  2  3  4  5  6  7  8
STATIC      seat 1  A  A  .  .  .  .  .  .     empty, but nobody can sit here
            seat 2  B  B  B  B  B  B  B  B     C and D wait until step 9

CONTINUOUS  seat 1  A  A  C  C  C  C  D  D     C sits down right away
            seat 2  B  B  B  B  B  B  B  B
```

I ran a pretend version of this (`python labs/batching_sim.py batching`). It's a simple simulation, not a real GPU:

| | Usual wait for first word | Unlucky wait (p99) | Longest freeze mid-answer | Words per second |
|---|---|---|---|---|
| Static | 5.92 s | 11.12 s | 11 ms | 1,777 |
| Continuous | 0.05 s | 0.15 s | **481 ms** | 2,104 |

Huge win. But look at the freeze column. It got *worse*. Why?

Because when someone new gets on, the helper has to stop and read their message. While that happens, everyone else waits.

## Better still: read long messages in small bites

![Before, a long document freezes someone's chat for up to 3.6 seconds. After, the document is read in small bites between words.](../images/07-freeze.png)

Now imagine someone gets on with a 15,000-token document. The whole bus stops while the helper reads it.

The fix is common sense. Read a bit of the document. Write one word for everybody. Read a bit more. Write another word for everybody. That's **chunked prefill**.

```mermaid
flowchart TD
    S["Start a new round"] --> D["First, one word<br/>for everyone already going"]
    D --> R{"Any time left<br/>this round?"}
    R -->|yes| C["Read a bite of<br/>a waiting message"]
    R -->|no| X["End the round"]
    C --> X
    X --> S
```

vLLM, a popular free AI server, already does this when it can. The size of the bite is a setting called `max_num_batched_tokens`:

- **Small bites:** words flow smoothly, but long documents take longer to start.
- **Big bites:** documents start sooner, but everyone else's words come out jerky.

There's a surprise waiting in [Scenario 3](../scenarios/03-long-documents-freeze-chat.md): small bites stop the freezing, but they *don't* stop short messages getting stuck in line behind a long one.

## So just keep adding people?

No. A fuller bus moves more people in total, but each person's ride gets slower. And at some point there's no desk space left for notes. There's no perfect number. It depends on how fast each person needs to be served.

## Quick check

**A thousand requests, all the same length, all ready at once. Does continuous batching help much?** Not much. It shines when people arrive at different times and want different lengths, which is real life.

**Next:** [stop wasting desk space](04-paging-and-prefix-caching.md)
