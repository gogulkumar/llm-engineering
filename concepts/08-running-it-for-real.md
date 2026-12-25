# 8. The stuff that wakes you up at night

The post that started all this stops at "use many GPUs". Here's what it leaves out. It's also what goes wrong most often in real life.

## The whole thing in one picture

```mermaid
flowchart TD
    U["People"] --> G["Front door<br/>who are you, and<br/>are you over your limit?"]
    G --> RC{"Did we already<br/>answer this?"}
    RC -->|yes| Q["Send the saved answer"]
    RC -->|no| RT["Who's the best<br/>helper for this?"]
    RT -->|normal day| A["AI servers"]
    RT -->|too busy| F["A smaller model, or<br/>'sorry, try again soon'"]
    A --> M["Keep an eye<br/>on the numbers"]
    A --> E["Spot-check<br/>the answers"]
    M --> AL["Wake someone up<br/>if it's bad"]
    M --> AS["Add or remove<br/>servers"]
```

## When too many people come

![Letting everyone in makes 160 people happy. Keeping the line short makes 400 happy.](../images/11-goal.png)

Letting everybody in feels kind. But then everyone waits forever and nobody's happy. So:

1. **Limit by amount of text, not number of messages.** One message can be ten words or a whole book.
2. **Keep the line short.** When it's full, say "we're busy, try in 10 seconds" straight away.
3. **Important things first.** A person waiting in a chat goes before a background job.
4. **Do a bit less.** Shorter answers, or a smaller model, until things calm down.
5. **Stop when they leave.** If someone closes the tab, stop writing their answer.

## "Try again" can break everything

Your server has a slow moment. Every app gets an error and tries again. And again. And again. Now you have four times the traffic at the worst possible time. You did this to yourself.

So: wait a bit longer before each new try, make the wait **random** so they don't all come back together, and give up after a few.

## What to keep an eye on

These are the names vLLM uses. Other tools have similar ones.

| What you want to know | Where to look |
|---|---|
| Are people waiting in line? | `vllm:num_requests_waiting`, `vllm:request_queue_time_seconds` |
| Is it slow to start? | `vllm:time_to_first_token_seconds` |
| Are words slow or jerky? | `vllm:inter_token_latency_seconds` |
| Is the desk full? | `vllm:kv_cache_usage_perc` |
| Are we throwing away work? | `vllm:num_preemptions` |
| Are shared notes being used? | `vllm:prefix_cache_hits` ÷ `vllm:prefix_cache_queries` |

**Don't trust "GPU usage: 100%".** It usually just means *something* was running. One person can make it show 100%. It's like saying a bus is "in use" because the engine is on.

And check the speed from the *user's* side too. Your server can't see their bad connection.

## What it really costs

A GPU costs the same per hour whether it's busy or bored. Say it's $2.50 an hour and writes 5,000 tokens a second (both numbers are made up for the example):

- Busy all the time: **$0.14** for a million tokens
- Busy 20% of the time: **$0.69** for a million tokens

Same GPU, five times the price. A GPU sitting around doing nothing is often your biggest cost.

## Are the answers still good?

![Ten questions all look fine. Three hundred questions show 24 wrong answers.](../images/19-ten-questions.png)

Every speed trick is a chance to quietly make the answers worse. And nobody gets an alarm for "slightly wrong".

So keep a set of real questions where you know the right answers. Run it before *every* change. [Scenario 13](../scenarios/13-faster-but-worse.md) shows what happens if you don't.

**Next:** pick [a scenario](../README.md#the-disasters).
