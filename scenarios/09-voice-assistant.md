# Scenario 9: the voice assistant with awkward silences

**Product:** a phone assistant that books appointments.
**Lesson:** at human conversation speed, the model is only one part of the delay.

## The situation

The model answers in 3 seconds. On a phone call, that feels broken. People say "hello?" and talk over it.

**Arjun's first answer:** "Get a faster GPU."

## Walk through it

**1. Clarify.** What must be fast? Not the full answer. **The time until the caller hears the first sound.** Aim for about one second.

**2. Count.** Write a budget. These numbers are illustrative:

| Step | Waiting for the full answer | Overlapped |
|---|---|---|
| Notice the caller stopped | 300 ms | 300 ms |
| Speech to text | 200 ms | 50 ms, transcribed while speaking |
| First token | 300 ms | 150 ms, prefix cached |
| Generate text | 3,000 ms (150 tokens at 50/s) | 200 ms (first 10 tokens) |
| Text to speech, first sound | 150 ms | 150 ms |
| Network | 100 ms | 100 ms |
| **Caller waits** | **4,050 ms** | **950 ms** |

**3. Find the limit.** The *order of work*. Every step waits for the previous one to finish completely.

```mermaid
sequenceDiagram
    participant C as Caller
    participant S as Speech to text
    participant M as Model
    participant V as Voice
    C->>S: Speaking...
    S->>S: Transcribes along the way
    C->>S: Stops
    S->>M: Final text
    M->>V: "Sure, for Tuesday,"
    V->>C: Speaks at once
    M->>V: "I have 3 or 4 p.m."
    V->>C: Continues without a gap
```

**4. Fix.**
1. **Stream everything**, and speak the first phrase immediately. This is most of the win and costs no hardware.
2. **Keep prompts short and prefixes cached.**
3. **Use a smaller model** if it passes booking tests.
4. **Speculative decoding.** It fits well: low load, one user's speed matters.
5. **Small batches and nearby servers.**
6. **Stop generating when the caller interrupts.**

**5. The cost.** Speaking early means you can't take words back, so check anything important *before* confirming it. Small batches cost more per call.

**6. Prove it.** p95 time from end of speech to first sound, measured on the phone line, not at the model.

## If they push further

**"Is more tokens per second always better here?"** No. Speech runs at roughly 3 to 4 tokens a second. Beyond a comfortable margin, faster generation is unused. Time to the first phrase matters more.

**"The model must check a calendar first."** That adds a tool call and a second model call. Say something useful while it runs: "Let me check Tuesday."

**"How is code completion different?"** Similar need for speed, but most requests are abandoned as the user keeps typing. Cancel quickly, or you'll spend GPUs on suggestions nobody sees.
