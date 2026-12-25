# Scenario 30: the first person every morning waits three minutes

**The app:** a small company's own AI, used only during office hours.
**What you'll learn:** switching things off saves money, and somebody pays for it by waiting.

## What happened

GPUs are expensive, so Arjun switches them off when nobody's using them. The bill drops nicely. But every morning at 8:03, the first person asks something and waits. And waits. Three minutes. She thinks it's broken. She's told everyone it's broken.

**Arjun's first answer:** "It's only one person a day."

*Stop here. Is it, though?*

## Let's work it out

![Waking a sleeping GPU takes about three minutes: get a machine, download the software, load the model, warm up. Starting at 7:45 means nobody waits.](../images/42-first-person-waits.png)

It's like a cold oven. You can't put the pizza in just because you've pressed the button.

**What are we really asking?** What happens in those three minutes? (Example times. Measure yours.)

| | |
|---|---|
| Get a machine | 60 s |
| Download the software | 60 s |
| Load the model, 16 GB | 40 s |
| Warm up | 20 s |

This is called a **cold start**. And it isn't once a day. It happens after lunch too, and after every quiet half hour.

**How much would it cost to leave it on?** Say $2.50 an hour. All day, all month: **$1,800**. Only office hours, 10 hours on 22 days: **$550**.

**What runs out first?** Patience.

**What's the cheapest fix?** You know when people arrive! It's an office!

1. **Preheat the oven.** Switch on at 7:45 and off at 6. No clever system needed, just a timer.
2. **Don't fall asleep so quickly.** Wait an hour before switching off, not five minutes.
3. **Make waking up faster.** Keep the software and the model on a fast disk nearby. Then 100 of those 180 seconds nearly disappear.
4. **Have someone stand in.** While your GPU wakes up, send the question to an AI company's API. If your data is allowed to go there.
5. **At the very least, say so.** "Waking up, about 2 minutes." People forgive waiting. They don't forgive *wondering*.

**What do we give up?** A few hundred dollars a month, compared with switching everything off. Compare it with ten people waiting and complaining.

**How will we know it worked?** Look at the *slowest* wait each day, not the average. The average never showed this, because it's one person among hundreds.

## If they keep asking

**"What if people use it at random times, day and night?"** Then compare the cost of always-on with just using an API and paying per question. For a small, uneven load, the API usually wins. See [Scenario 14](14-api-or-own-gpus.md).

**"Isn't this the same as the football rush?"** The same slow start, a different problem. [There](06-traffic-spike.md) too many people came at once. Here it's only one, but nobody was home.
