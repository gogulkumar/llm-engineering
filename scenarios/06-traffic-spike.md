# Scenario 6: five times the traffic in twenty seconds

**The app:** a football app that explains what just happened on the pitch.
**What you'll learn:** in a sudden rush, new servers come too late. Saying "no" nicely works.

## What happened

GOAL! Everybody asks "what happened?" at once. Traffic jumps from 6 questions a second to 30, for 20 seconds. Then it's back to normal. But 40 seconds later, people are *still* waiting about 25 seconds for a first word.

**Arjun's first answer:** "Turn on autoscaling. It adds servers when we're busy."

*Stop here. Would that have saved him?*

## Let's work it out

![A new server takes about three minutes to be ready, but the rush lasts 20 seconds.](../images/12-too-late.png)

**What are we really asking?** How long is the rush? 20 seconds. How long will a fan wait? A few seconds, then they'll just watch the replay.

**How much work is it?** 600 questions in 20 seconds, far more than one GPU can handle.

**What runs out first?** Time. Look at what a new server has to do before it can help:

```text
seconds       0        30        60        90       120       150       180
              |---------|---------|---------|---------|---------|---------|
the rush      [ GOAL ]
new server    [ notices ][  finds a machine  ][ loads the model, warms up  ][ready]
```

(These times are made up, but "a few minutes" is common.) Help arrives when the party's over.

**What's the cheapest fix?** Keep the line short, and turn people away when it's full. From the simulator (`python labs/batching_sim.py spike`), with 960 questions in total:

| | Got a quick answer (under 2 s) | Usual wait | Turned away |
|---|---|---|---|
| Let everyone in | 160 people | 25.5 s | 0 |
| Keep the line to 30 | **400 people** | 0.18 s | 381 |

Read that again. By saying no to 381 people, we made **2.5 times more people happy**. When everyone was let in, the GPU worked itself to death writing answers for people who had already given up.

Here's a trap for you: the "let everyone in" version wrote *more words per second*. If that's the only number on your dashboard, the disaster looks like a success.

(It's still not perfect. The unluckiest people who got in waited 6 seconds. A shorter line would help.)

![Letting everyone in makes 160 people happy. Keeping the line short makes 400 happy.](../images/11-goal.png)

But wait. Think about this app. **Everyone is asking the same question about the same goal!** So write *one* answer and send it to everyone. The best fix here has nothing to do with GPUs.

Then:
- Make "no" friendly: a short ready-made message, or "try again in 10 seconds".
- You know when the match starts. Add servers *before* kick-off.
- Keep a bit of spare room all the time.

**What do we give up?** Some fans get turned away. And spare servers cost money when nothing's happening. Agree on this with your boss *before* the match, not during it.

**How will we know it worked?** Replay the same rush. Count how many people got a *quick* answer, and how soon things went back to normal.

## If they keep asking

**"When should new servers be added?"** When the line grows or the desk fills up. Not when "GPU usage" is high. That's nearly always high.

**"Everyone you turned away presses 'try again'."** Then you've just booked a second rush. Tell each app to wait a *random* number of seconds.
