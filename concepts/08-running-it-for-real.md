# Concept 8: running it for real

The original post stops at distributed inference. This is what it leaves out, and what usually wakes people up at night.

## A complete system

```mermaid
flowchart TD
    U["Users"] --> G["Gateway<br/>identity, token limits, priority"]
    G --> RC{"Answer already saved?"}
    RC -->|yes| Q["Reply at once"]
    RC -->|no| RT["Router<br/>load and prefix aware"]
    RT -->|normal| A["Model servers"]
    RT -->|overloaded| F["Smaller model<br/>or an honest 'busy' reply"]
    A --> M["Metrics and traces"]
    A --> E["Sampled quality checks"]
    M --> AL["Alerts"]
    M --> AS["Autoscaler<br/>adds or removes servers"]
```

## Overload: refuse early, on purpose

Accepting everything feels generous and fails everybody. In order:

1. **Limit by tokens, not requests.** One request may be 100 tokens or 100,000.
2. **Cap the queue** and reply "busy" at once with a time to retry.
3. **Protect what matters.** Live chat goes before background jobs.
4. **Reduce quality on purpose:** shorter answers, a smaller model, fewer optional steps.
5. **Cancel abandoned work.** If the user closes the tab, stop generating.

## Retries can turn a wobble into an outage

If every client retries three times, a brief slowdown can become up to four times the traffic at the worst moment. Wait longer after each failure, **add randomness** so clients don't return together, cap total retries, and retry in one layer only.

## What to watch

These are vLLM's metric names. Other engines have equivalents.

| Question | Metric |
|---|---|
| Are people waiting? | `vllm:num_requests_waiting`, `vllm:request_queue_time_seconds` |
| Slow to start? | `vllm:time_to_first_token_seconds` |
| Slow or jumpy streaming? | `vllm:inter_token_latency_seconds` |
| Is memory full? | `vllm:kv_cache_usage_perc` |
| Is work being repeated? | `vllm:num_preemptions` |
| Is prefix caching working? | `vllm:prefix_cache_hits` ÷ `vllm:prefix_cache_queries` |

**GPU utilization is a poor guide.** The common figure means "something was running during this period", not "the GPU was working efficiently". One user can show close to 100%.

Also measure at the client. Server metrics can't see the network, or a gateway holding back your stream.

## Cost

```
cost per million tokens = GPU price per hour ÷ (tokens per second × 3,600 × share of time busy) × 1,000,000
```

With an assumed $2.50 per hour and 5,000 tokens per second:
- busy 100% of the time: **$0.14** per million tokens
- busy 20% of the time: **$0.69** per million tokens

Same hardware, five times the price. Idle time is often your biggest cost.

## Quality is a production metric

Every optimization is a chance to make answers quietly worse. Keep a fixed set of real tasks with known good results. Run it before every change to the model, precision, engine or prompt. See [Scenario 13](../scenarios/13-faster-but-worse.md).

**Next:** pick [a scenario](../README.md#the-scenarios).
