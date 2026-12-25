# 6. Why "90% busy" already feels broken

Arjun looks at his dashboard. "We're at 90%. So we have 10% to spare."

"At 90%," says Maya, "you're already in trouble."

## One tiny formula worth knowing

Think of a café. 10 people walk in every minute, and each stays 5 minutes. How many are inside at any moment? 50.

```
people inside = people arriving × how long each one stays
```

That's called **Little's law**. For our AI server: 1,667 messages a second × 10 seconds each = about 16,700 being answered at any moment.

It also tells you something useful. Make each answer twice as fast, and only half as many people are inside at once. So you need half the desk space.

## Queues are fine, fine, fine, then awful

![The line is 1 person at 50% busy, 4 at 80%, 9 at 90% and 19 at 95%.](../images/24-busy-queue.png)

Think of a supermarket checkout. When it's half busy, you walk straight up. When it's nearly always busy, one slow customer makes a line, and there's never a quiet moment for the line to clear.

```text
how busy   how long you wait
50%        #
60%        ##
70%        ##
80%        ####
85%        ######
90%        #########
95%        ###################
```

Going from 80% to 90% busy sounds like a small step. The wait more than doubles. (This comes from the simplest queue maths. A real AI server won't match exactly, but the shape is the same.)

**And above 100%?** People arrive faster than you can serve them. The line just keeps growing until fewer people come.

## So what do you do?

- **Leave some room.** Don't plan to run at 95%.
- **Don't let the line get endless.** Someone who's waited 40 seconds has probably left.
- **Have an express lane.** Don't make someone with one apple wait behind three full trolleys.
- **Look at the unlucky people, not the average.** Trouble shows up there first.

## The test that fools you

Say you test with 50 pretend users. Each one waits for their answer before asking again. When your server slows down, *they slow down too*. So everything looks fine. This is called a **closed-loop** test.

Real people don't work like that. New ones keep arriving no matter how slow you are. So test that way: send messages at a steady pace, whatever happens, and slowly turn it up until something breaks. That's an **open-loop** test. In vLLM's testing tool, the setting is `--request-rate`.

## Quick check

**You send more traffic. Words per second stays the same, but waiting keeps going up. What happened?** You've hit the ceiling. The extra people are just standing in line.

**Next:** [okay, now we can buy more GPUs](07-many-gpus.md)
