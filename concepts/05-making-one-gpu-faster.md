# Concept 5: FlashAttention, quantization and speculative decoding

Three famous tricks. Each attacks a **different** limit, and using one on the wrong limit does nothing.

```mermaid
flowchart TD
    Q{"What is the problem?"} -->|"Attention over long text is slow"| F["FlashAttention<br/>move less data"]
    Q -->|"Weights too big or too slow to read"| Z["Quantization<br/>smaller numbers"]
    Q -->|"One user's words come too slowly"| S["Speculative decoding<br/>several tokens per step"]
```

## FlashAttention: same maths, less travel

Standard attention builds a table comparing every token with every other token. For 10,000 tokens, that is 100 million entries. The GPU spends much of its time moving this table between its large main memory and its small, very fast on-chip memory.

[FlashAttention](https://arxiv.org/abs/2205.14135) works through the table in small tiles that fit in fast memory. It never writes the full table to main memory.

- The result is **exact**, not an approximation (apart from ordinary rounding).
- Extra memory grows in line with length instead of with its square.
- The arithmetic **still grows with the square** of the length. It is faster, not free.
- It helps most when processing many tokens at once: training and prefill.

You will rarely implement it. Serving engines already include it or similar kernels. In an interview, the point to make is *"it reduces memory movement, not the amount of arithmetic"*.

## FlashAttention or PagedAttention?

They are often confused because of the names. **FlashAttention** is about *how attention is computed*. **PagedAttention** is about *how the KV cache is stored*. Servers use both.

## Quantization: smaller numbers

Store weights with fewer bits.

| Format | 8B weights | 70B weights |
|---|---|---|
| 16-bit | 16 GB | 141 GB |
| 8-bit | 8 GB | 71 GB |
| 4-bit | about 4 GB | about 35 GB |

(4-bit formats need a little extra for scaling values.)

It leaves more room for KV cache, and decode can speed up because there are fewer bytes to read. **The cost is accuracy**, and the damage is uneven: general chat may look fine while maths, code or less common languages suffer. Test on your own task. Lower precision is also not automatically faster, because the hardware needs good support for that format.

## Speculative decoding: guess, then check

A cheap **draft** guesses several next tokens. The large model checks them all in one step and keeps the correct ones, up to the first mistake.

```mermaid
flowchart LR
    D["Draft guesses:<br/>the cat sat on"] --> V["Large model checks<br/>all 4 in one step"]
    V --> R["Accepts: the cat sat<br/>Rejects: on"]
    R --> N["Adds its own token: beside<br/>4 tokens from 1 large step"]
    N --> D
```

Checking four tokens costs little more than producing one when the GPU is waiting on memory. With the standard method, the output follows the same distribution as the large model alone. Some faster variants relax this, so check which one you're using.

If each guess is accepted with probability *a*, and you draft *k* tokens, the expected tokens per large step are `(1 − a^(k+1)) ÷ (1 − a)`. With a = 0.7 and k = 4, that's about 2.8. The real speedup is smaller, because drafting takes time too.

**When it disappoints:** under heavy load. A full batch already uses the spare compute, so rejected guesses are wasted work. vLLM's docs position it for low to medium request rates. It is a **latency** tool first.

## Check yourself

**First token is slow on long prompts. Speculative decoding?** No. That is prefill. Try prefix caching or shorter prompts.

**Which of the three can change your model's answers?** Quantization. The other two, in standard form, preserve them.

**Next:** [Concept 6: queues](06-queues-and-latency.md)
