# Scenario 8: ten million tickets by morning

**The job:** label 10 million old support tickets before 8 a.m.
**What you'll learn:** when nobody's waiting, nearly all the rules flip.

## What happened

Arjun uses the same setup as his chat app. Twelve hours later it's 9% done. Then it crashes. And starts again from zero.

**Arjun's first answer:** "Send more at the same time."

*Stop here. What's different about this job?*

## Let's work it out

![A taxi goes now and goes fast because someone is waiting. A cargo ship is filled right up because nobody is.](../images/14-taxi-ship.png)

**What are we really asking?** Does anyone care when *one* ticket is done? No. Only when the *last* one is. Chat is like a taxi: go now, go fast. This is like a cargo ship: fill it right up, and nobody minds if one box is slow.

**How much work is it?** Each ticket is 1,500 tokens in and 150 out. If one GPU handles 10,000 tokens a second (a guess):

```
10 million × 1,650 tokens ÷ 10,000 = 1,650,000 seconds ≈ 458 hours on one GPU
To finish in 12 hours: about 39 GPUs
```

**What runs out first?** GPU time, and nearly all of it goes on *reading*. Of the 1,500 tokens in each ticket, 1,000 are the same labelling instructions. Read ten million times.

**What's the cheapest fix?**

```mermaid
flowchart LR
    D[("10 million<br/>tickets")] --> F["Throw out repeats.<br/>Simple rules do<br/>the easy ones"]
    F --> Q["To-do list,<br/>in small piles"]
    Q --> W1["GPU, packed full"]
    Q --> W2["GPU, packed full"]
    W1 & W2 --> R[("Save each<br/>result")]
    R -->|"pile not finished?"| Q
```

1. **Read the instructions once.** Put them first so they can be reused. That alone takes you from 39 GPUs to **16**.
2. **Skip what you can.** Throw out repeats. A ticket that says only "refund please" doesn't need AI.
3. **Try a small model.** Labelling is an easy job. Check a sample.
4. **Pack the GPU full.** Nobody's watching the first word appear.
5. **Ask for short answers.** Just `billing`, not a paragraph about why.
6. **Save as you go.** Work in small piles. If it crashes, you redo one pile, not the whole night.
7. **Rent the cheap machines** that can be taken away at any time. Because of step 6, that no longer hurts.

Using a company's API instead? Ask about their "batch" option. It's usually cheaper if you can wait.

**What do we give up?** Any single ticket might take hours. This setup would be awful for chat, so don't mix the two.

**How will we know it worked?** Do 10,000 first. Read some results. Time it. *Then* plan the full run. You don't want to find a mistake in your prompt at ticket nine million.

## If they keep asking

**"One pile keeps crashing."** There's probably one weird ticket in it. Try a few times, put it aside, and move on.

**"Can we use the chat GPUs at night?"** Great idea, they're bored anyway. Just make sure real people always go first.
