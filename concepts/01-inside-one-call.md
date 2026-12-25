# Concept 1: what happens inside one call

Arjun has made thousands of API calls. Maya asks what happens between sending the prompt and seeing the first word. "The model thinks?" he says.

## The journey of one query

```mermaid
sequenceDiagram
    participant U as User
    participant G as Gateway
    participant S as Scheduler
    participant P as GPU
    U->>G: "Summarise this contract..."
    G->>G: Check identity and limits
    G->>S: Text becomes tokens, request joins queue
    Note over S: Waits for memory and a slot
    S->>P: Prefill: read the whole prompt
    P-->>U: First token
    loop Decode: once per token
        P->>P: Produce one token
        P-->>U: Stream it
    end
    P->>S: Finished, memory released
```

Models read and write **tokens**, which are pieces of words. In English, 1,000 tokens is very roughly 750 words.

## Two phases that behave like different programs

**Prefill** reads the prompt. All prompt tokens are known in advance, so the GPU processes them in parallel. It does a great deal of arithmetic, so it is usually limited by **compute**.

**Decode** writes the answer. Each token depends on the one before it, so tokens come out one at a time. For every token, the GPU must read essentially all the model's weights from its memory (mixture-of-experts models read only part). There is little arithmetic per byte read, so it is usually limited by **memory bandwidth**.

| | Prefill | Decode |
|---|---|---|
| Work | Reads the whole prompt at once | Writes one token per step |
| Usually limited by | Compute | Memory bandwidth |
| Users feel it as | Wait for the first word | Speed of the words after that |
| Made worse by | Long prompts | Large models, long answers |

This one split explains most of what follows. When someone says "the LLM is slow", your first question should be: **slow to start, or slow to continue?**

## A speed limit you can calculate

Llama 3.1 8B has about 8 billion parameters at 2 bytes each, so about 16 GB of weights. NVIDIA lists the H100 SXM at 3,350 GB/s of memory bandwidth. Reading the weights once per token gives:

```
3,350 GB/s ÷ 16 GB ≈ 209 tokens per second, at best, for one user
```

Real speed is lower. The important part is the next question: if one user only gets about 200 tokens a second, how do servers produce thousands? They read the weights once and produce a token for **many users in the same step**. That is [batching](03-batching.md), and it is why serving one user per GPU is so wasteful.

## The words for measuring it

- **TTFT** (time to first token): queue wait plus prefill.
- **ITL** (inter-token latency), also called **TPOT**: the gap between tokens while streaming. TPOT is usually the per-request average, while ITL looks at individual gaps, so ITL reveals freezes that TPOT hides.
- **End-to-end latency:** roughly TTFT + ITL × (output tokens − 1).
- **Throughput:** total tokens per second across everyone.
- **p99:** 99% of requests were at least this good. An average can look fine while 1 in 100 users suffers.
- **Goodput:** requests per second that met your latency target. Throughput counts answers that arrived too late to matter. Goodput doesn't.

## Check yourself

**Why does doubling the answer length hurt more than doubling a short prompt?** Prompt tokens are processed together. Answer tokens each need another full step.

**A 20,000-token prompt with a one-word answer is slow. Would a faster decode help?** No. Almost all the time is prefill or queueing.

**Next:** [Concept 2: memory and the KV cache](02-memory-and-kv-cache.md)
