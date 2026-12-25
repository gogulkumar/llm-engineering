# Concept 6: queues, and why 90% busy feels broken

Arjun's dashboard says the system is at 90% capacity. "Ten percent spare," he says. Maya: "At 90%, you're already in trouble."

## Little's law: the most useful formula here

```
requests running at once = requests arriving per second × seconds each one takes
```

1,667 requests per second × 10 seconds = about 16,700 running. It works for any stable system, and it tells you something practical: **make each answer twice as fast and half as many are running at once**, so you need half the KV memory.

## Waiting grows slowly, then suddenly

Requests arrive in clumps. A nearly full system has no gaps in which to catch up. For the simplest queue model, average waiting time is proportional to `busy ÷ (1 − busy)`:

| How busy | Relative wait |
|---|---|
| 50% | 1 |
| 80% | 4 |
| 90% | 9 |
| 95% | 19 |
| 99% | 99 |

```text
busy   relative wait
50%    #
60%    ##
70%    ##
80%    ####
85%    ######
90%    #########
95%    ###################
```

A real LLM server runs many requests at once, so its curve differs, but the bend is the same. Going from 80% to 90% busy doesn't add 10% more waiting. Here it more than doubles it.

**Above 100%, there is no steady state.** The queue grows for as long as the overload lasts, and then has to drain.

## What to do about it

- **Leave room.** Decide your normal load from the latency target, not from what the hardware can survive.
- **Limit the queue.** A request that has waited 40 seconds may belong to someone who has already left.
- **Separate different kinds of work.** One lane for 200-token chats and another for 20,000-token documents.
- **Look at p99, not the average.** Queue trouble shows up in the slowest requests first.

## Two ways to load-test, one of them misleading

**Closed loop:** 50 pretend users each wait for an answer before sending again. When the server slows, *they slow down too*, which hides the overload.

**Open loop:** requests arrive at a fixed rate whatever happens, as with the public internet. This finds the point where the system falls over. In `vllm bench serve`, use `--request-rate`, and raise it step by step.

## Check yourself

**Throughput is flat but latency keeps climbing as you add load. What has happened?** You passed capacity. Extra requests are only making the queue longer.

**Next:** [Concept 7: many GPUs](07-many-gpus.md)
