# Scenario 2: 100,000 users, the interview question

**The app:** a chat assistant. This time the company runs its own model, Llama 3.1 8B.
**What you'll learn:** check *everything* that could run out, then plan for the worst one.

## What happened

![Arjun in an interview. Asked what happens with 100,000 users, he says he'd add more servers. Asked what happens if the AI is the slow part, he has no answer.](../images/01-interview.png)

This is the question that beat Arjun. He said "add more servers". The interviewer could have asked, "How many?" He had no idea.

That's the real problem with his answer. It isn't wrong. It's empty.

*Stop here. Try it yourself first.*

## Let's work it out

**What are we really asking?** Say the interviewer agrees to this: 100,000 people have the app open. Each sends one message a minute. A message has 1,500 tokens going in and 500 coming out. An answer takes 10 seconds.

**How much work is it?**

```
100,000 people ÷ 60 seconds   ≈ 1,667 messages a second
1,667 × 10 seconds            ≈ 16,667 answers being written at once
1,667 × 1,500 tokens          = 2,500,000 tokens to read every second
1,667 × 500 tokens            ≈ 833,000 tokens to write every second
```

**What runs out first?** Two things could. Check both.

*Desk space.* While the AI writes, it keeps notes on each chat ([the KV cache](../concepts/02-memory-and-kv-cache.md)). Here that's 0.26 GB per chat. An 80 GB GPU has about 56 GB free for notes, so 213 chats fit. `16,667 ÷ 213` = **79 GPUs**.

Arjun is thrilled. "79!"

"You're not done," says Maya.

*Speed.* Say one GPU can read 10,000 tokens a second, or write 10,000 a second. Reading needs 250 GPUs. Writing needs another 84. That's **334 GPUs**.

If he'd stopped at 79, he'd have been short by four times. (The 10,000 is a guess, by the way. Finding the real number is what [the final project](../capstone.md) is for.)

```mermaid
flowchart LR
    U["100,000 people"] --> R["1,667 messages<br/>a second"]
    R --> M["For space:<br/>79 GPUs"]
    R --> P["For speed:<br/>334 GPUs"]
    M & P --> X["Plan for the<br/>bigger one: 334"]
    X --> Y["Stop re-reading<br/>old text: 159"]
    Y --> Z["Leave some<br/>breathing room:<br/>about 230"]
```

**What's the cheapest fix?** Look at what's eating the time: three quarters of it is *reading*. And in a chat, most of what gets read is stuff the AI has already read: the same instructions, the same earlier messages.

So keep those notes instead of taking them again ([prefix caching](../concepts/04-paging-and-prefix-caching.md)). If that covers 70% of the reading, you go from 334 GPUs to **159**. That's 175 GPUs you didn't have to buy.

Imagine he'd bought first and thought later.

After that: shorter answers, a smaller model for easy messages, [better batching](../concepts/03-batching.md). *Then* buy.

Try it with your own numbers:

```bash
python labs/capacity.py
python labs/capacity.py --cache-hit 0.7
```

**What do we give up?** The notes live on one server, so each person has to go back to the same one. That makes it harder to spread people evenly. Also, 159 GPUs running flat out would mean terrible lines. To run at a comfortable 70% busy, you need about 230.

**How will we know it worked?** Test one real GPU with realistic messages. Swap the guesses for real numbers. Then watch how often notes get reused, and how long unlucky people wait.

## The one-minute answer

![Arjun at a whiteboard: 79 GPUs to hold the chats, 334 to do the work, and 159 once you stop re-reading the same text.](../images/21-answer.png)

Say it in your own words, something like:

> "First I'd ask if that's people with the app open or people waiting for an answer. If each sends one message a minute, that's about 1,700 a second, and 17,000 being answered at once. On a small model, just holding those chats takes about 80 GPUs. But I think reading the prompts is the bigger problem. That could be over 300, though I'd want to test it. So first I'd stop re-reading the same text, with prefix caching, and send people back to the same server. That could cut it in half. Then I'd add enough copies to stay around 70% busy, and have a plan to turn people away in a rush. And I'd test on one GPU before buying anything."

## If they keep asking

**"Now they upload 128,000-token documents."** Each one needs 16.8 GB of notes. Only three fit on a GPU. That's a whole different system. See [Scenario 3](03-long-documents-freeze-chat.md).

**"Answers must take 5 seconds, not 10."** Good news: half as many are going at once, so half the space. Bad news: each person needs words twice as fast, so each GPU can help fewer people at a time.

**"What if all 100,000 press Enter at the same moment?"** Then averages don't help you. That's [Scenario 6](06-traffic-spike.md).
