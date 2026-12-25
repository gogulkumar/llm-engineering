# Practice questions

Take five minutes for each one. **Say your answer out loud**, as if someone's sitting across from you. Then open the answer.

Give yourself a point for each of [the six questions](00-the-method.md) you covered:
- Did you ask what they really mean?
- Did you do some rough maths?
- Did you say what runs out first?
- Did you start with the cheapest fix?
- Did you say what you'd give up?
- Did you say how you'd check?

Most people forget the last two.

### 1. A teammate wants to reserve space for a full 128,000-token chat for every user, on the 8B model. What do you say?
<details><summary>Answer</summary>

"That's 16.8 GB per person. We'd fit three people on a GPU!" Hand out space bit by bit instead, and set a sensible maximum. **You give up:** a few very long chats. **Check:** how long are people's chats really?
</details>

### 2. The first word takes twice as long as yesterday. Same number of users, same message length.
<details><summary>Answer</summary>

I'd bet the saved notes stopped working. Did someone put the time or the user's name at the top of the prompt yesterday? Or start sending people to different servers? Look at how often notes were reused, before and after. **Check:** undo the change and see if it recovers.
</details>

### 3. You turn on "guessing ahead" (speculative decoding). Faster in testing, slower with real users. Why?
<details><summary>Answer</summary>

In testing you had one user and lots of spare time. With real users the GPU is packed, so every wrong guess steals time from somebody else. The guesses may also be worse on real questions. Only use it when it's quiet, or on separate GPUs for people who need speed.
</details>

### 4. A bit of maths. A model has 60 layers, 4 KV heads, 128 numbers each, 2 bytes per number. How much space do 100 chats of 8,000 tokens need?
<details><summary>Answer</summary>

`2 × 60 × 4 × 128 × 2 = 122,880` bytes for each token. Times 8,000 is about 0.98 GB for each chat. Times 100 is **98 GB**. That's more than an 80 GB GPU, before you've even loaded the model.
</details>

### 5. 20 questions a second come in, and each takes 6 seconds. You get it down to 4. What changes?
<details><summary>Answer</summary>

Before: 20 × 6 = 120 going at once. Now: 20 × 4 = 80. So you need a third less space. **But ask how it got faster.** If you did it by helping fewer people at a time, each GPU may now do less in total.
</details>

### 6. "Let's split the model over two GPUs so we can help twice as many people." It already fits on one.
<details><summary>Answer</summary>

Just make two copies. They don't have to talk to each other, and if one breaks, the other keeps going. Splitting is for a model that's too big, or when each person needs faster words.

One fair point for the other side: two copies means two rulebooks taking up desk space. If the model nearly fills the GPU, splitting leaves more room for people.
</details>

### 7. Your test with 50 users was perfect. Real life falls over with the same amount of traffic.
<details><summary>Answer</summary>

Your pretend users were too polite. They waited for an answer before asking again, so when the server slowed down, they did too. Real people keep coming, and in bunches. Test again with a steady flow that doesn't slow down, with real message lengths, and look at the unlucky ones.
</details>

### 8. Your boss wants to offer 1,000,000-token chats.
<details><summary>Answer</summary>

"What do people want to do with it?" On the 8B model, that'd be 131 GB of notes for *one person* (and that model can't go that long anyway). Would finding the right few pages work just as well? If they truly need it: a model made for it, its own GPUs, its own price, and a limit on how many at once.
</details>

### 9. You've tried every trick. It's still too slow, and there's no money.
<details><summary>Answer</summary>

Do less. Save common answers. Write shorter ones. Send easy questions to a small model. Do the non-urgent stuff at night. Decide who gets turned away when it's busy. Then tell your boss honestly: faster, better or cheaper. We can't have all three.
</details>

### 10. The big one: design an AI coding helper for 10,000 developers. (Take 30 minutes.)
<details><summary>What a good answer has in it</summary>

- **It's really two apps.** Suggestions while you type: tiny, instant, mostly ignored. And a chat agent: long, slow, expensive. Don't put them on the same GPUs.
- **Rough maths for each.** How many a second, how much text, and what does Monday at 10 a.m. look like?
- **Suggestions:** a small model. Wait for a pause in typing. Cancel straight away if they keep typing.
- **Agent:** keep the start of the prompt the same, reuse notes, send people back to the same server, limit the steps.
- **Privacy:** two companies' code never shares saved notes.
- **When it's too busy:** suggestions can just quietly not appear. Nobody gets angry.
- **How you know it's good:** did people *use* the suggestion? Did the task get done? Not just words per second.
</details>
