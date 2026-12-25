# Concept 3: batching, from static to continuous to chunked

Arjun's first server handles one request at a time. The GPU reads 16 GB of weights to make one token for one person. "You're driving a bus with one passenger," says Maya.

## Static batching: the bus leaves full and returns together

Collect several requests and run them together. The weights are read once and everyone gets a token. But answers have different lengths. The bus can't take new passengers until the *longest* trip ends, so finished seats stay empty.

## Continuous batching: get on and off at any stop

Decode runs in steps, so the scheduler can change the group **at every step**. A finished request leaves immediately and a waiting one takes its place. This was introduced as *iteration-level scheduling* in the Orca paper. TensorRT-LLM calls it *in-flight batching*.

```text
One GPU with two slots. Each letter is one step of work for that request.

step                1  2  3  4  5  6  7  8
STATIC      slot 1  A  A  .  .  .  .  .  .     finished seat stays empty
            slot 2  B  B  B  B  B  B  B  B     C and D wait until step 9

CONTINUOUS  slot 1  A  A  C  C  C  C  D  D     C takes the seat at step 3
            slot 2  B  B  B  B  B  B  B  B
```

From `python labs/batching_sim.py batching` (a simplified simulation, not a real GPU):

| | First token, median | First token, p99 | Longest freeze mid-answer | Tokens/s |
|---|---|---|---|---|
| Static | 5.92 s | 11.12 s | 11 ms | 1,777 |
| Continuous | 0.05 s | 0.15 s | **481 ms** | 2,104 |

Continuous wins almost everywhere. But look at the freeze column: it got *worse*. New arrivals have to be prefilled, and in this version everyone else stops while that happens.

## Chunked prefill: don't let one reader stop the bus

If a 15,000-token document arrives, its prefill holds up every answer in progress. **Chunked prefill** cuts it into pieces and mixes each piece with ongoing decodes.

```mermaid
flowchart TD
    S["Start of a step<br/>budget: 512 tokens"] --> D["Give each running answer 1 token first"]
    D --> R{"Budget left?"}
    R -->|yes| C["Fill it with a piece of a waiting prompt"]
    R -->|no| X["Run the step"]
    C --> X
    X --> S
```

vLLM works this way by default where it can: it schedules decodes first, then fills the remaining budget (`max_num_batched_tokens`) with prefill.

- **Smaller budget:** smoother streaming, but slower first tokens for long prompts.
- **Larger budget:** faster first tokens and usually better throughput, but bumpier streaming.

[Scenario 3](../scenarios/03-long-documents-freeze-chat.md) shows this, plus a surprise: chunking alone doesn't stop short chats *queueing behind* the document.

## Bigger batches are not free

As the batch grows, throughput rises and then flattens, while each user's stream slows down. There is no single best batch size, only the best one **for your latency target**.

## Check yourself

**Your traffic is 1,000 requests with identical lengths, all available at once. How much does continuous batching help?** Much less. Its advantage comes from varied lengths and staggered arrivals.

**What ends the growth of a batch?** Usually KV memory or your latency target.

**Next:** [Concept 4: paging and prefix caching](04-paging-and-prefix-caching.md)
