# Scenario 9: the phone assistant with awkward silences

**The app:** you call, and an AI books your appointment.
**What you'll learn:** don't make everything wait for everything else.

## What happened

You ask, "Can I come Tuesday?" Then... silence. Four seconds of it. Callers say "Hello? Are you there?" and start talking over the answer.

**Arjun's first answer:** "Get a faster GPU."

*Stop here. Where do those four seconds go?*

## Let's work it out

![One step after another gives four seconds of silence. Overlapping the steps gives about one second.](../images/15-silence.png)

**What are we really asking?** What needs to be quick? Not the whole answer. **Just the first sound.** People are fine once they hear someone talking. Aim for about one second.

**How much work is it?** Write down where the time goes. (These numbers are examples.)

| Step | One after another | Overlapping |
|---|---|---|
| Notice the caller stopped talking | 0.3 s | 0.3 s |
| Turn speech into text | 0.2 s | 0.05 s, done while they talk |
| AI's first word | 0.3 s | 0.15 s, instructions already read |
| AI writes the answer | **3 s**, all of it | 0.2 s, just the first few words |
| Turn text into a voice | 0.15 s | 0.15 s |
| Phone line | 0.1 s | 0.1 s |
| **Silence** | **about 4 s** | **about 1 s** |

**What runs out first?** The caller's patience. The AI writes the *entire* answer before anyone starts speaking. Think how you talk. You don't plan the whole speech first. You say "Sure, Tuesday..." while you're still checking.

```mermaid
sequenceDiagram
    participant C as Caller
    participant S as Listener
    participant M as AI
    participant V as Voice
    C->>S: "Can I come Tuesday?"
    S->>S: Writes it down while they speak
    S->>M: Here's what they said
    M->>V: "Sure, for Tuesday,"
    V->>C: Starts speaking
    M->>V: "I have 3 or 4 p.m."
    V->>C: Keeps going, no gap
```

**What's the cheapest fix?**
1. **Start speaking after the first few words.** This is most of the win, and it's free.
2. **Keep the instructions short**, and reuse the notes on them.
3. **Use a smaller model**, if it still books correctly.
4. **Guess ahead** ([speculative decoding](../concepts/05-making-one-gpu-faster.md)). A good fit here, because we care about one person's speed.
5. **Stop talking when the caller interrupts.** Like a polite human.

**What do we give up?** Once you've said it out loud, you can't take it back. So never say "You're booked!" until the booking really went through.

**How will we know it worked?** Measure the silence on a real phone call. Not at the AI, on the phone.

## If they keep asking

**"So more words per second is always better?"** No. People speak about 3 or 4 tokens a second. Once the AI is comfortably ahead of the voice, extra speed is no use. The *first* words matter most.

**"It has to check the calendar first."** Then say something while it checks: "Let me look at Tuesday for you." That's what people do.

**"How is this different from code suggestions in an editor?"** Those need to be fast too. But people keep typing, so most suggestions are never seen. Cancel them quickly or you're paying for nothing.
