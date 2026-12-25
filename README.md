# LLM inference, taught through situations

You can build apps on LLM APIs. Then someone asks what happens at 100,000 users, or why answers freeze mid-sentence, or why the bill doubled, and "add more servers" is all you have.

This course fixes that. You follow **Arjun**, who builds on LLM APIs and has just failed an interview, and **Maya**, who runs inference systems. Each scenario is a different product with a different problem. You see Arjun's first answer, why it breaks, and how to work out a better one.

**You need:** basic Python and some experience with LLM APIs. No GPU knowledge.

## How to use it

1. Read [the method](00-the-method.md). Six steps, used everywhere.
2. Pick a scenario. **Stop after "Arjun's first answer" and write down your own.** If you only read, it will feel clear and you won't be able to repeat it.
3. Follow links to a concept when you need it.
4. Change the numbers in a lab and predict the result first.
5. Test yourself with [the practice questions](practice.md), then do [the capstone](capstone.md).

```mermaid
flowchart LR
    M["The method"] --> S["A scenario"]
    S -->|"unknown idea"| C["A concept"]
    C --> S
    S --> L["A lab"]
    L --> P["Practice questions"]
    P --> K["Capstone:<br/>a real GPU"]
```

## The scenarios

They stand alone, so start with whichever is closest to your work.

| # | Situation | What really runs out |
|---|---|---|
| 1 | [The app worked until people used it](scenarios/01-api-rate-limits.md) | Provider's token limit |
| 2 | [100,000 users, the interview question](scenarios/02-hundred-thousand-users.md) | Compute, after memory looked like the answer |
| 3 | [One long document freezes everyone's chat](scenarios/03-long-documents-freeze-chat.md) | Turns on the GPU |
| 4 | [Answers stall as conversations grow](scenarios/04-memory-runs-out.md) | KV cache memory |
| 5 | [The agent that re-reads its manual](scenarios/05-agent-with-a-huge-prompt.md) | Compute, wasted on repeats |
| 6 | [Five times the traffic in 20 seconds](scenarios/06-traffic-spike.md) | Time |
| 7 | [The 70B model that won't fit](scenarios/07-model-does-not-fit.md) | GPU memory |
| 8 | [Ten million documents by morning](scenarios/08-overnight-batch.md) | Throughput |
| 9 | [The voice assistant with awkward silences](scenarios/09-voice-assistant.md) | Time to first sound |
| 10 | [The bill doubled, the users didn't](scenarios/10-bill-doubled.md) | Money |
| 11 | [GPU at 100%, everyone unhappy](scenarios/11-gpu-at-100-percent.md) | Five different things |
| 12 | [One server dies and takes the rest](scenarios/12-one-server-dies.md) | Spare capacity |
| 13 | [Twice as fast, and quietly wrong](scenarios/13-faster-but-worse.md) | Trust |
| 14 | [Should we run our own model?](scenarios/14-api-or-own-gpus.md) | Usage |

## The concepts

1. [What happens inside one call](concepts/01-inside-one-call.md)
2. [GPU memory and the KV cache](concepts/02-memory-and-kv-cache.md)
3. [Batching: static, continuous, chunked](concepts/03-batching.md)
4. [PagedAttention and prefix caching](concepts/04-paging-and-prefix-caching.md)
5. [FlashAttention, quantization, speculative decoding](concepts/05-making-one-gpu-faster.md)
6. [Queues and latency](concepts/06-queues-and-latency.md)
7. [Many GPUs](concepts/07-many-gpus.md)
8. [Running it for real](concepts/08-running-it-for-real.md)

Also: [reading guide](reading-guide.md) for vLLM, SGLang, TensorRT-LLM and the papers, and a [glossary](glossary.md).

## The labs

They run on a laptop, without a GPU. Only the KV cache lab and the tests need `pip install numpy pytest`.

```bash
python labs/capacity.py        # users → GPUs
python labs/kv_cache.py        # same answer, far less work
python labs/paging.py          # why reserving the maximum wastes memory
python labs/batching_sim.py    # five serving experiments
python -m pytest labs
```

## How far to trust the numbers

- **Exact arithmetic:** memory sizes and KV cache calculations.
- **Simulated:** results from `batching_sim.py`. It uses a simple formula for GPU speed. Trust which option wins and why, not the exact values.
- **Assumed:** GPU speeds such as 10,000 tokens per second, and all prices. They're marked as assumptions.
- **Invented:** Arjun, Maya and the products.

Engines change quickly. Settings and metric names were checked against the vLLM docs and source in December 2026.
