# 2. The desk fills up: memory and the KV cache

"Hang on," says Arjun. "If it writes one word at a time, does it read the whole chat again for every word?"

"It would," says Maya. "Unless it takes notes."

## Taking notes

As the helper reads each word, it jots down a note: what this word is about, and what it adds. When writing the next word, it looks at the notes. No need to read everything again.

Those notes are the **KV cache**. K and V stand for *key* and *value*, the two parts of each note. "Cache" just means "saved so we don't redo it".

```mermaid
flowchart LR
    subgraph without["Without notes"]
        A1["Read word 1 again"] --> A4["Write word 4"]
        A2["Read word 2 again"] --> A4
        A3["Read word 3 again"] --> A4
    end
    subgraph with["With notes"]
        B1[("Notes on<br/>words 1 to 3")] --> B4["Write word 4"]
    end
```

How much does it help? Run `python labs/kv_cache.py`. It's a tiny toy model that reads 200 words and writes 100, both ways:

```
same outputs:             True
K/V computed, no cache:   24,950
K/V computed, with cache: 299
```

Exactly the same answer, with 83 times fewer notes to write. Every serious AI server does this.

It's not magic, though. The helper still has to *look over* all the notes for each new word.

## The catch: notes take up desk space

![At lunch 426 chats fit on the desk. By 9 p.m. the notes have piled up and only 21 fit.](../images/09-desk-fills.png)

Every word of every open chat needs a note. How big is one? For Llama 3.1 8B:

```
2 (K and V) × 32 layers × 8 heads × 128 numbers × 2 bytes = 131,072 bytes
```

You don't have to memorise that. Those numbers come from the model's settings file. Just remember the result: **about 128 KB for every token**. It sounds tiny. It isn't:

| How long the chat is | Notes, 8B model | Notes, 70B model |
|---|---|---|
| 1,000 tokens | 0.13 GB | 0.33 GB |
| 2,000 tokens | 0.26 GB | 0.66 GB |
| 20,000 tokens | 2.6 GB | 6.6 GB |
| 128,000 tokens | 16.8 GB | 41.9 GB |

Look at the last row. One person's very long chat takes more space than the whole 8B model.

## Where an 80 GB desk goes

```mermaid
flowchart LR
    G["80 GB desk"] --> W["Rulebook: 16 GB<br/>never changes"]
    G --> O["Elbow room: about 8 GB<br/>my guess"]
    G --> K["Notes: about 56 GB<br/>grows with every word"]
    K --> N["Room for 213 chats<br/>of 2,000 tokens"]
```

This is the big idea on this page. Most people ask, "Does the model fit?" The better question is: **"After the model fits, how much desk is left?"** That leftover space decides how many people you can help at once.

## How to save desk space

- **Keep shorter chats.** Drop or shorten old messages.
- **Share notes.** If everyone's chat starts the same way, keep one copy. More in [lesson 4](04-paging-and-prefix-caching.md).
- **Pick a model with smaller notes.** Models differ a lot here. Check before you choose.
- **Write smaller.** Store the notes with fewer digits. Then check the answers are still good.
- **Use a side table.** Move notes for quiet chats to cheaper memory, and bring them back when the person returns.

Some newer models take notes differently and need less space. So check your model's settings before you trust this sum.

## Quick check

**If I shrink the rulebook to half its size, do the notes shrink too?** No, they're separate things. You just get 8 GB of desk back. That takes you from 213 chats to 244. Nice, but not double.

**Someone's app is open but they aren't typing. Are they using GPU space?** They don't have to be. Once an answer is finished, their notes can be thrown away. The price is reading the chat again when they come back.

**Next:** [helping many people at once](03-batching.md)
