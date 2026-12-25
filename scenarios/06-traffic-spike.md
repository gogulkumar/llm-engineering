# Scenario 6: five times the traffic in twenty seconds

**Product:** a sports app that explains what just happened.
**Lesson:** autoscaling can't save you from a spike. Saying no can.

## The situation

A goal is scored. Traffic jumps from 6 to 30 requests per second for 20 seconds. Forty seconds after traffic is back to normal, people still wait about 25 seconds for a first word.

**Arjun's first answer:** "Turn on autoscaling."

## Walk through it

**1. Clarify.** How long is the spike, and how fast must answers be? 20 seconds, and useless after a few seconds.

**2. Count.** 600 requests arrive in 20 seconds. The GPU handles far fewer. A new server takes minutes: get a machine, download the image, load 16 GB of weights, warm up.

**3. Find the limit.** Queue time. The new server arrives after the spike is over.

```text
seconds       0        30        60        90       120       150       180
              |---------|---------|---------|---------|---------|---------|
traffic       [spike]
autoscaler    [ notices ][  gets a machine  ][ loads model and warms up   ][ready]
```

(Timings are illustrative. Measure your own.)

**4. Fix.** From `python labs/batching_sim.py spike`, 960 requests in total:

| | Good answers (first token within 2 s) | First token, median | Refused |
|---|---|---|---|
| Accept everything | 160 | 25.50 s | 0 |
| Queue limited to 30 | **400** | 0.18 s | 381 |

Refusing 381 people served **2.5 times as many** well. With an endless queue, the GPU worked hard on answers nobody was waiting for any more. It even produced *more tokens per second* (2,218 against 1,747), which is why throughput alone misleads.

A tighter queue would help further: p99 is still 6 seconds for those accepted.

Then, for this product:
1. **Everyone asks the same thing.** Generate one explanation of the goal and send it to all. The best fix here isn't about GPUs at all.
2. Make refusal kind: a short prepared message, a smaller model, or "try again in 10 seconds".
3. Match schedules are known, so add servers *before* kick-off.
4. Keep some spare capacity, and keep weights on local disk so servers start sooner.

**5. The cost.** Some users are refused. Spare servers cost money while idle. Decide this with the product owner before the match.

**6. Prove it.** Goodput during a replayed spike, and how long recovery takes.

## If they push further

**"What should trigger autoscaling?"** Waiting requests and KV usage. GPU utilization is near 100% at normal load too, so it says little.

**"Refused users all press retry."** Then you've scheduled a second spike. Ask clients to wait a *random* time.
