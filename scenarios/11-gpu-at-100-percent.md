# Scenario 11: GPU at 100%, and everyone unhappy

**Product:** any self-hosted model.
**Lesson:** diagnose before you treat. The same complaint has five different causes.

## The situation

"It's slow." GPU utilization shows 100%.

**Arjun's first answer:** "It's maxed out. Buy more GPUs."

Maya: "It showed 100% on the day you had one user."

That figure usually means *some work was running*, not that the GPU was used well.

## Walk through it

```mermaid
flowchart TD
    A["It's slow"] --> B{"Slow at the server too,<br/>or only at the client?"}
    B -->|"only client"| B1["Network, gateway,<br/>tokenizing, buffering"]
    B -->|"server too"| C{"Slow to start,<br/>or slow to continue?"}
    C -->|start| D{"Long queue time?"}
    D -->|no| D1["Long prefill:<br/>shorten or cache prompts"]
    D -->|yes| E{"KV cache nearly full?"}
    E -->|yes| E1["Memory limit:<br/>shorter context, more room"]
    E -->|no| E2["Compute limit, or a setting<br/>caps running requests"]
    C -->|continue| F{"Steady slowness,<br/>or sudden freezes?"}
    F -->|steady| F1["Batch too large<br/>or model too heavy"]
    F -->|freezes| F2["Evictions, or<br/>large prefills cutting in"]
```

## Five patients

Cover the right-hand column and decide for yourself.

| Case | Waiting | KV used | Evictions | First token | Token gap | Diagnosis |
|---|---|---|---|---|---|---|
| A | 80 | 99% | Many | Slow | Freezes | **Memory full.** Lower the running limit, shorten context, then add memory. |
| B | 80 | 30% | 0 | Slow | Normal | **Something other than memory caps it.** Check the maximum running requests, then prefill load. |
| C | 0 | 40% | 0 | Slow | Normal | **Long prompts.** Prefix caching, shorter input. |
| D | 0 | 70% | 0 | Fine | Slow, steady | **Batch too large for your target.** Lower it, or add replicas. |
| E | 0 | 10% | 0 | Fine at server, slow at client | Arrives in bursts | **Not the GPU.** A proxy is probably holding back the stream. |

All five can show high GPU utilization. **New GPUs would do nothing for case E** and are the wrong first step for most of the rest.

**The cost of skipping this:** weeks waiting for hardware, then the same complaint.

**Prove it.** Predict before you change anything: "If this is prefill, halving prompt length should roughly halve first-token time." If the prediction fails, the diagnosis was wrong. Change one thing at a time.

## If they push further

**"No metrics exist. What do you add first?"** Queue time, TTFT, token gap, KV usage and prompt length, per request. Those five separate all the cases above, with a client-side timer for E.

**"Only 1% of requests are slow."** Compare *those* with the rest: length, server, time of day, customer. Rare problems usually share a cause.
