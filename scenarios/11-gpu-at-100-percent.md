# Scenario 11: the GPU says 100%, and everyone's unhappy

**The app:** any app where you run your own model.
**What you'll learn:** "it's slow" can mean five different things.

## What happened

People say, "It's slow." The dashboard says GPU usage is 100%.

**Arjun's first answer:** "It's full! Buy more GPUs."

"It also said 100% when you had one user," says Maya.

That number usually just means *something was running*. A bus with its engine on is "in use", even with one passenger.

*Stop here. What would you check?*

## Let's work it out

![A bus with one passenger and a full bus both show GPU 100%.](../images/17-bus-100.png)

Do what a doctor does. Ask where it hurts before writing the prescription.

```mermaid
flowchart TD
    A["It's slow"] --> B{"Slow on our server,<br/>or only on their screen?"}
    B -->|"only their screen"| B1["Not the GPU. Look at the<br/>network and what's in between"]
    B -->|"our server"| C{"Slow to start,<br/>or slow once going?"}
    C -->|"to start"| D{"Are people<br/>waiting in line?"}
    D -->|no| D1["Messages are too long.<br/>Shorten or reuse"]
    D -->|yes| E{"Is the desk full?"}
    E -->|yes| E1["Out of space"]
    E -->|no| E2["Out of speed, or a setting<br/>is holding people back"]
    C -->|"once going"| F{"Always slow,<br/>or sudden freezes?"}
    F -->|"always"| F1["Too many people at once,<br/>or the model is too big"]
    F -->|"freezes"| F2["People getting kicked out, or<br/>a long document cutting in"]
```

## Five patients

Cover the last column with your hand. Work out each one yourself.

| | In line | Desk full? | Kicked out | First word | Words after that | What's wrong |
|---|---|---|---|---|---|---|
| A | 80 | 99% | Many | Slow | Freezes | **Out of space.** Let fewer in, shorten chats, then add memory. |
| B | 80 | 30% | 0 | Slow | Fine | **It isn't space.** Is there a setting limiting how many people get in? If not, too much reading. |
| C | 0 | 40% | 0 | Slow | Fine | **Long messages.** Shorten them, or reuse notes. |
| D | 0 | 70% | 0 | Fine | Always slow | **Too many at once.** Let fewer in, or add copies. |
| E | 0 | 10% | 0 | Fine for us, slow for them | Comes in lumps | **Not the GPU at all.** Something in between is holding the words back. |

All five can show "GPU 100%". New GPUs would do **nothing** for patient E, and they're the wrong first step for most of the others.

**What do we give up by skipping this?** Weeks waiting for new hardware, and then the same complaint.

**How will we know we're right?** Make a guess you can test. "If long messages are the problem, then cutting them in half should make the first word come about twice as fast." Try it. If it doesn't happen, you were wrong. Good to know! And change only one thing at a time.

## If they keep asking

**"We don't measure anything. Where do we start?"** Five numbers for each request: time in line, time to first word, gap between words, how full the desk is, and how long the message was. Plus a timer on the user's side, to catch patient E.

**"Only 1 in 100 is slow."** Then compare those with the rest. Longer? Same server? Same customer? They usually have something in common.
