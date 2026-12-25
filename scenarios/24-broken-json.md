# Scenario 24: "Sure! Here's your data:"

**The app:** it reads invoices and puts them into the accounting system.
**What you'll learn:** when a computer reads the answer, "nearly right" is wrong.

## What happened

The AI should reply with neat, computer-readable data (called **JSON**), like this:

```json
{"total": 120.50, "date": "2026-03-01"}
```

Usually it does. But at 2 a.m. it wrote, "Sure! Here's your data:" first. The program expected a `{` and got an "S". Everything stopped.

**Arjun's first answer:** "I'll write *ONLY RETURN JSON!!!* in capital letters."

*Stop here. Will shouting help?*

## Let's work it out

![A letter with friendly words around it doesn't fit through the slot. A form with fixed boxes always fits, but the number inside can still be wrong.](../images/36-broken-json.png)

**How much of a problem is it?** Say 2 in 100 come out broken. That sounds small. With 10,000 invoices a day, it's **200 failures every day**.

**What runs out first?** Predictability.

**What's the cheapest fix?** Don't ask nicely for a form. *Hand it a form.*

1. **Use structured output.** Most AI companies, and free servers such as vLLM, let you give the exact shape: a number here, a date there. The AI then can only write things that fit. Use this instead of shouting.
2. **Check it anyway.** Did it finish, or was it cut off halfway? Is the date a real date?
3. **If it's bad, try once more, and say what was wrong.** If failures were pure bad luck, 2 in 100 twice in a row is only 4 in 10,000. Some invoices will fail every time, though, so stop after that.
4. **Put the hopeless ones aside** for a person. Never let one strange invoice block the other 9,999.

**Now the trap.** The form is perfect. Every box is filled. And the total says 12,050 instead of 120.50. **The right shape doesn't mean the right answer.** So check the meaning too: do the items add up to the total? And give it a box for "I can't read this", or it'll put *something* in there just to fill the space.

**What do we give up?** Very strict or complicated forms can make answers a bit worse. Keep the form simple.

**How will we know it worked?** Two separate numbers: how many had the right shape (should be nearly all), and how many had the right *values*. Check that one against invoices that a person has typed in.

## If they keep asking

**"Can I just cut out everything before the first `{`?"** As an emergency patch, okay. But then you'll meet a missing comma, then a missing bracket, and you'll be patching forever.

**"Next month we need another box."** Then old and new will be mixed for a while. Put a version number on the form, and make new boxes optional at first.
