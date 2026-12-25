# Scenario 20: the agent that refunded twice

**The app:** a support agent that can really give people their money back.
**What you'll learn:** an AI that only talks can be wrong. An AI that *does* things can be expensive.

## What happened

A customer is owed $80. The agent presses "refund". The payment system is slow, and nothing comes back. So the agent thinks, "That didn't work," and presses it again. The customer gets $160.

By Friday it's happened 40 times.

**Arjun's first answer:** "I'll tell the AI to only refund once."

*Stop here. Did the AI do anything stupid?*

## Let's work it out

![Without a receipt number, a slow refund is sent twice and pays $160. With the same receipt number, the second request is recognised and pays $80.](../images/32-refunded-twice.png)

**What are we really asking?** Honestly, the AI was quite sensible. You press the lift button again when nothing happens, don't you? The problem is that "no answer" doesn't mean "it didn't happen". The refund went through. Only the *reply* got lost.

**How much of a problem is it?** Say 10,000 refunds a week, and 4 in every 1,000 replies get lost. That's 40 double refunds a week, at $80 each: $3,200. Every week.

**What runs out first?** Safety. The button does the same thing twice if you press it twice.

**What's the cheapest fix?** Fix the *button*, not the AI.

1. **Give every refund a receipt number.** Order 5512 gets number R-5512. If the same number comes in again, the system says, "Already done," and pays nothing. The proper name is an **idempotency key**. The number must come from your code, not from the AI, or it may make up a new one the second time.
2. **Check before trying again.** "Has R-5512 been refunded?"
3. **Put limits in the code.** Up to $50, go ahead. Above that, a person says yes. The AI can't talk its way past a rule in the code.
4. **Never more than they paid.** Obvious to you. Not to the AI. So put it in the code.
5. **Write everything down.** Who asked, what the AI decided, what really happened.

**What do we give up?** Larger refunds wait for a person. That's a feature.

**How will we know it worked?** Break it on purpose: make the payment system "forget" to answer, and check that only one refund goes out. Then compare the money sent with the money owed, every day.

## If they keep asking

**"What if step 3 of 5 fails?"** Then you've got a half-finished job. Know how to undo each step (cancel the booking, return the money), or save your place so that you can carry on from there.

**"When can we let it work alone?"** Start with it only *suggesting*. Compare with what people actually did for a few weeks. Then let it do small, undoable things. Trust is earned, for AI too.
