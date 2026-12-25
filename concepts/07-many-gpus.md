# Concept 7: many GPUs

"So *now* do we add servers?" asks Arjun. "Yes," says Maya. "But for which reason? There are two, and they need different designs."

```mermaid
flowchart TD
    Q{"Does one copy of the model<br/>fit on one GPU, with room for users?"}
    Q -->|Yes| R["Run more copies<br/>replicas"]
    Q -->|No| T{"Does it fit on<br/>one machine's GPUs?"}
    T -->|Yes| TP["Tensor parallelism<br/>split every layer"]
    T -->|No| PP["Tensor within a machine,<br/>pipeline between machines"]
    TP --> R2["Then run more copies<br/>of that group"]
    PP --> R2
```

## Replicas: more copies

Each GPU has the full model and its own users. Copies don't talk to each other, so capacity scales almost in line with GPUs, and a failure affects only its own users. **Start here if the model fits.**

## Tensor parallelism: split each layer

Every GPU holds a slice of every layer, and they combine results in every layer. Memory and bandwidth add up, so large models fit and decode gets faster. The cost is constant communication, so it needs very fast links and usually stays inside one machine. Two GPUs give less than double the speed. The number of attention heads must also divide evenly by the number of GPUs.

## Pipeline parallelism: split by layers

GPU 1 runs the first layers, GPU 2 the next. They exchange data only between stages, so slower links are acceptable. It helps with fit and throughput, but it doesn't make one user's answer faster: each token still passes through every stage.

| | Fixes | Doesn't fix |
|---|---|---|
| Replicas | Too many users | Model too large |
| Tensor parallel | Model too large, slow decode | Failures: lose one GPU, lose the group |
| Pipeline parallel | Model too large for one machine | Single-user speed |

**Mixture-of-experts** models use only some of their weights per token. Their experts can be spread across GPUs (*expert parallelism*). All the weights must still be in memory, and popular experts can overload their GPUs.

## Splitting prefill from decode

Prefill needs compute and decode needs memory bandwidth, and they disturb each other. **Disaggregated serving** runs them on separate GPUs.

```mermaid
flowchart LR
    R["Router"] --> P1["Prefill GPUs<br/>read prompts"]
    P1 -->|"send KV cache"| D1["Decode GPUs<br/>write answers"]
    D1 --> U["User"]
```

You can size and tune each group separately, and streaming becomes smoother. But the KV cache has to travel: a 10,000-token prompt on the 8B model is 1.3 GB. That is about 0.1 s at 100 Gb/s, plus overhead. vLLM's docs are blunt that it is for controlling latency and **does not improve throughput** by itself. What research such as [DistServe](https://arxiv.org/abs/2401.09670) reports is better *goodput*: more requests within the latency target. Try chunked prefill first, because it is far simpler.

## Routing: which copy gets the request?

- **Round robin** ignores that one request may be 100 times bigger than another.
- **Least loaded** should count waiting requests and KV usage, not just connections.
- **Cache-aware** sends a conversation to the copy that already has its prefix. Taken too far, it overloads one popular copy, so combine it with load.

## Adding copies takes time

A new copy needs a machine, a container image, gigabytes of weights, and warm-up. That is often minutes. Traffic spikes take seconds. So autoscaling handles the daily rise and fall, while spare capacity and [load shedding](08-running-it-for-real.md) handle spikes. Scale on **queue length and KV usage**, not GPU utilization.

**Next:** [Concept 8: running it for real](08-running-it-for-real.md)
