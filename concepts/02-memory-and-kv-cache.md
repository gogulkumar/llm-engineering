# Concept 2: GPU memory and the KV cache

"If decode makes one token at a time," Arjun asks, "does the model re-read the whole conversation for every word?"

"It would," says Maya, "if we let it forget."

## The problem the cache solves

In attention, each token produces a **key** ("what I contain") and a **value** ("what I contribute"). A new token compares its **query** ("what I'm looking for") with the keys of all earlier tokens. The keys and values of old tokens don't change when new tokens arrive, so we keep them. That is the **KV cache**.

```mermaid
flowchart LR
    subgraph without["Without a cache: step 4"]
        A1["Recompute token 1"] --> A4["Token 4"]
        A2["Recompute token 2"] --> A4
        A3["Recompute token 3"] --> A4
    end
    subgraph with["With a cache: step 4"]
        B1[("Saved K and V<br/>for tokens 1 to 3")] --> B4["Compute token 4 only"]
    end
```

`python labs/kv_cache.py` runs a tiny attention layer both ways, with a 200-token prompt and 100 output tokens:

```
same outputs:             True
K/V computed, no cache:   24,950
K/V computed, with cache: 299
```

The answers are identical, with 83 times fewer key and value calculations. No serious server runs without it. The cache doesn't make decode free, though: each new token still reads all the saved keys and values.

## The bill: speed is paid for with memory

```
KV bytes per token = 2 (K and V) × layers × KV heads × head size × bytes per number
```

For Llama 3.1 8B: `2 × 32 × 8 × 128 × 2 = 131,072 bytes`, or 128 KiB **for every token of every active conversation**.

| Conversation length | KV cache, 8B | KV cache, 70B |
|---|---|---|
| 1,000 tokens | 0.13 GB | 0.33 GB |
| 2,000 tokens | 0.26 GB | 0.66 GB |
| 20,000 tokens | 2.6 GB | 6.6 GB |
| 128,000 tokens | 16.8 GB | 41.9 GB |

At 128,000 tokens, one user's conversation takes more memory than the whole 8B model.

## Where 80 GB goes

```mermaid
flowchart LR
    G["80 GB GPU"] --> W["Weights: 16 GB<br/>fixed"]
    G --> O["Working space: about 8 GB<br/>assumed"]
    G --> K["KV cache: about 56 GB<br/>grows with users and length"]
    K --> N["213 conversations<br/>of 2,000 tokens"]
```

This changes how you think about capacity. The question is not just "does the model fit?" but **"how much room is left after it fits?"** That remaining space decides how many people you can serve at once.

## Ways to shrink it

- **Hold fewer tokens:** trim history and cap context length.
- **Share tokens:** store a common prefix once. See [Concept 4](04-paging-and-prefix-caching.md).
- **Choose a model with fewer KV heads:** grouped-query attention shares KV heads between query heads. Llama 3.1 8B has 32 query heads but only 8 KV heads, so its cache is a quarter of what it would otherwise be.
- **Use fewer bytes per number:** quantize the cache, then check quality.
- **Move it out:** copy idle conversations to CPU memory or disk. Bringing them back takes time, so this pays off only when loading beats recomputing.

This formula covers standard attention. Models with sliding-window, latent or hybrid attention store less, so check the model's config before you calculate.

## Check yourself

**Does quantizing the weights to 8 bits halve the KV cache?** No. They are separate. It frees 8 GB on the 8B model, which raises the count from 213 to 244 conversations. Useful, but far from double.

**Why does an idle chat cost nothing on the GPU?** Once an answer finishes, its cache can be evicted. The cost returns as prefill when the user comes back.

**Next:** [Concept 3: batching](03-batching.md)
