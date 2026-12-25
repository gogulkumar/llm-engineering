# Scenario 26: it forgot the allergy

**The app:** a cooking assistant you can chat with for hours.
**What you'll learn:** a long chat isn't the same as a good memory.

## What happened

First message: "I'm allergic to peanuts." Forty messages later: "What should I make tonight?" The assistant says, "How about a lovely satay, with peanut sauce?"

**Arjun's first answer:** "We need a model with a bigger memory."

*Stop here. Where did the allergy go?*

## Let's work it out

![The chat only keeps the last 20 messages, so the allergy from message 1 fell off the end. A sticky note always stays in view.](../images/38-forgot-the-allergy.png)

**What are we really asking?** Does an AI remember anything? No! Every time you send a message, your app sends the *whole chat* again. The AI reads it fresh, like someone waking up with no memory and a diary next to the bed.

Arjun's app sent only the last 20 messages, to save money. The allergy was in message 1. It fell off the end of the diary.

**How much of a problem is it?** Not everything matters equally. "I like pasta" is nice to know. "Peanuts could kill me" isn't.

**What runs out first?** Space. But a bigger space alone won't save you. In a very long chat, an AI can overlook something in the middle, just like you would in a 300-page diary. And you pay for all those pages, every time.

**What's the cheapest fix?** Do what a good nurse does. Don't re-read the whole history. Look at the front of the folder.

```mermaid
flowchart TD
    M["New message"] --> F{"Something worth<br/>keeping?"}
    F -->|yes| N["Write it on<br/>the sticky note"]
    F -->|no| R["Just chat"]
    N & R --> B["Send to the AI:<br/>sticky note + short summary<br/>+ last few messages"]
```

1. **A sticky note** with the important facts, sent *every time*: allergic to peanuts, cooks for four.
2. **A short summary** of the older chat.
3. **The last few messages**, word for word.
4. **For danger, don't trust memory at all.** Check every recipe for peanuts with normal code before showing it.

**What do we give up?** Something has to decide what goes on the note, and it'll sometimes choose badly. So let people *see* the note, fix it and delete things. It's their life, after all.

**How will we know it worked?** Write test chats that say something important at the start, talk about other things for 50 messages, and then check. For allergies, the score has to be perfect. That's why step 4 is code.

## If they keep asking

**"What if I say 'I'm vegetarian', and next month I say 'I eat fish now'?"** Then the note must be *changed*, not added to. Keep the date with every fact, and let the newest one win.

**"Should it remember things between chats?"** Only if people know and agree. "How did it know that?!" is a horrible feeling.
