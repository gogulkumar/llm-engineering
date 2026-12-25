# Concept 4: PagedAttention and prefix caching

## The restaurant that seats everyone at a table for 40

A request arrives. How much KV memory should it get? You don't know how long the answer will be. The simple approach reserves the maximum, say 8,192 tokens, in one continuous strip. Most requests use a fraction of it, and nobody else can use the rest.

**PagedAttention** borrows an idea from operating systems. Split memory into small blocks and hand them out as needed. A table records where each request's blocks are, so they don't have to sit side by side.

```mermaid
flowchart LR
    subgraph req["What each request sees"]
        A["Request A<br/>block 0, 1, 2"]
        B["Request B<br/>block 0, 1"]
    end
    T["Block table"]
    subgraph gpu["Actual GPU memory"]
        M1["slot 1: A0"]
        M2["slot 2: B0"]
        M3["slot 3: A1"]
        M4["slot 4: B1"]
        M5["slot 5: A2"]
        M6["slot 6: free"]
    end
    A --> T
    B --> T
    T --> M1 & M2 & M3 & M4 & M5
```

`python labs/paging.py` compares the two with room for 400,000 tokens and mixed request lengths:

```
reserve max    48 requests fit, 18.0% of KV memory holds real tokens
paged         244 requests fit, 99.3% of KV memory holds real tokens
```

That is a toy with made-up lengths, but the reason is real. The [PagedAttention paper](https://arxiv.org/abs/2309.06180) reports 2 to 4 times higher throughput than the systems it compared against in 2023. Paging is now standard, so don't expect that gain over a modern server.

### The catch: you have promised more than you own

Since nobody reserves their maximum, growing answers can fill the memory. Then the scheduler must **preempt**: remove a request, free its blocks, and later recompute it. That user's answer pauses. Occasional preemption is fine. Constant preemption means you are repeating work. See [Scenario 4](../scenarios/04-memory-runs-out.md).

## Prefix caching: blocks can be shared

If two requests begin with the same tokens, the KV blocks for that beginning are identical. Keep them and skip the prefill.

```mermaid
flowchart LR
    P["System prompt and tools<br/>6,000 tokens, stored once"] --> U1["User 1's question"]
    P --> U2["User 2's question"]
    P --> U3["User 3's question"]
```

**The rule that catches everyone: it must match from the very first token.** vLLM identifies each block by a hash of its own tokens *and the block before it*. Change one early token and every later block is different. SGLang's RadixAttention stores prefixes in a tree instead, but the rule is the same.

```
Bad:   [Time: 14:03:22] [system prompt] [tools] [question]   ← nothing after the time matches
Good:  [system prompt] [tools] [Time: 14:03:22] [question]   ← prompt and tools are reused
```

Know its limits:
- It saves **prefill**. It doesn't speed up decode.
- vLLM reuses only **full blocks**.
- Each server has its own cache unless you add a shared one, so routing matters.
- Cached prefixes are evicted when memory is needed.
- Sharing between customers can leak information through timing: a fast reply reveals that someone already sent that text. vLLM offers a per-request `cache_salt` to keep groups apart.

## Prefix cache or KV cache?

People mix these up in interviews. The **KV cache** avoids repeated work *within* one answer. **Prefix caching** keeps KV blocks to avoid repeated work *between* requests. A **response cache** is a third thing: it stores finished answers and skips the model completely.

**Next:** [Concept 5: making one GPU faster](05-making-one-gpu-faster.md)
