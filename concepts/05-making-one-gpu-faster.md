# 5. Three famous speed tricks

You'll hear these three names everywhere. People throw them around as if they all do the same thing. They don't. Each one fixes a different problem, and using the wrong one does nothing.

```mermaid
flowchart TD
    Q{"What's the problem?"} -->|"Reading long text is slow"| F["FlashAttention<br/>less walking around"]
    Q -->|"The model is too big"| Z["Quantization<br/>a smaller rulebook"]
    Q -->|"One person's words<br/>come too slowly"| S["Speculative decoding<br/>guess ahead, then check"]
```

## FlashAttention: stop walking to the storeroom

To understand text, the model compares every word with every other word. For 10,000 words that's 100 million comparisons.

A GPU has a big storeroom (slower) and a tiny workbench (super fast). The old way wrote all 100 million results out to the storeroom, then went back to fetch them. Lots of walking.

[FlashAttention](https://arxiv.org/abs/2205.14135) does a small square at a time, right on the workbench, and never stores the giant table.

- The answer is **the same**. It isn't a shortcut that loses quality.
- The amount of maths is **the same too**. It just stops wasting time moving things around.
- So very long text is still a lot of work. Double the words, and you still get four times the comparisons.

You'll almost never build this yourself. It's already inside the tools. If asked, say: *"It cuts down on moving data, not on the maths."*

**Don't mix it up with PagedAttention.** The names sound alike. FlashAttention is about *doing the maths*. PagedAttention is about *storing the notes*. You use both.

## Quantization: a smaller rulebook

The rulebook is billions of numbers. Do they all need so many digits? Instead of 3.14159, maybe 3.1 will do. Fewer digits, smaller book.

| Digits kept | 8B model | 70B model |
|---|---|---|
| 16-bit (normal) | 16 GB | 141 GB |
| 8-bit | 8 GB | 71 GB |
| 4-bit | about 4 GB | about 35 GB |

You get two wins: more desk space for notes, and a thinner book is quicker to flip through.

**What you give up is some accuracy.** The tricky part is that the damage is uneven. Chatting may seem perfect while maths, code or less common languages get worse. So test it on *your* job, not on "hello, how are you?"

## Speculative decoding: finish my sentence

![A small AI guesses four words. The big AI checks them all at once, keeps three and fixes one.](../images/25-guess-ahead.png)

You know when a friend finishes your sentence, and you just say "yes, exactly"? That's this.

A small, quick model guesses the next few words. The big model checks them all in one go. It keeps the right ones and drops the rest from the first mistake on.

```mermaid
flowchart LR
    D["Small model guesses:<br/>the cat sat on"] --> V["Big model checks<br/>all 4 at once"]
    V --> R["Right: the cat sat<br/>Wrong: on"]
    R --> N["Big model adds: beside<br/>4 words in one go"]
    N --> D
```

Why is that faster? Checking four words takes one trip through the rulebook. Writing four words takes four trips.

If the guesses are right 70% of the time and you guess 4 ahead, you get about 2.8 words per trip. The real gain is smaller, because guessing takes some time too. In its normal form, it doesn't make the answers any worse.

**When it lets you down: when you're busy.** If the GPU is already full of people, there's no spare time to waste on wrong guesses. It's best for making *one person's* answer fast when things are fairly quiet.

## Quick check

**The first word is slow because messages are long. Would speculative decoding help?** No, that's a reading problem. Try shared notes or shorter messages.

**Which of the three can change your answers?** Quantization.

**Next:** [why "90% busy" already feels broken](06-queues-and-latency.md)
