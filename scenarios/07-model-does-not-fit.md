# Scenario 7: the 70B model that won't fit

**Product:** a contract reviewer whose lawyers say the 8B model isn't good enough.
**Lesson:** fitting the model is not the same as serving it.

## The situation

Arjun tries Llama 3.1 70B on his 80 GB GPU. It fails to load. He rents a second GPU and it loads. Then the fifth user has to wait.

**Arjun's first answer:** "141 GB of weights, 160 GB of GPUs. It fits!"

## Walk through it

**1. Clarify.** How many people at once, how long are the documents, and is 70B truly needed? Say 40 at once, 2,000 tokens each.

**2. Count.** Each needs 0.66 GB, so 40 need about 26 GB *on top of* the weights and about 8 GB of working space per GPU.

| Setup | Weights | Left for KV cache | Requests that fit |
|---|---|---|---|
| 1 GPU, 16-bit | 141 GB | none | Doesn't load |
| 2 GPUs, 16-bit | 141 GB | 2.8 GB | **4** |
| 2 GPUs, 8-bit | 71 GB | 73 GB | 111 |
| 1 GPU, 4-bit | 35 GB | 37 GB | 55 |
| 4 GPUs, 16-bit | 141 GB | 147 GB | 223 |

**3. Find the limit.** Memory. First for the weights, then for the KV cache.

```mermaid
flowchart TD
    A["70B needed?"] -->|"Tested: a mid-size model<br/>passes"| S["Use the smaller model"]
    A -->|"Yes, proven"| B{"Does 8-bit pass<br/>the lawyers' tests?"}
    B -->|yes| C["2 GPUs, 8-bit<br/>tensor parallel"]
    B -->|no| D["4 GPUs, 16-bit<br/>tensor parallel"]
    C --> E{"More users<br/>than fit?"}
    D --> E
    E -->|yes| F["Add another whole group"]
```

**4. Fix.** Two GPUs at 8-bit fit 111, comfortably above 40. One GPU at 4-bit also has room, at half the hardware, but carries more quality risk and slower output. For contracts, start at 8-bit and make 4-bit earn its place in testing.

Try it:

```bash
python labs/capacity.py --model 70b --gpu-gb 160 --overhead-gb 16 --weight-bytes 1 --users 240
```

**5. The cost.** The two GPUs work as one unit: if either fails, both stop. You need a second group for reliability.

**6. Prove it.** Run the lawyers' own past contracts through each version. Then measure speed.

## If they push further

**"What is the best decode speed for one user?"** On 4 H100s in 16-bit: `4 × 3,350 ÷ 141 ≈ 95` tokens per second as a ceiling. Communication lowers it.

**"Why not split across two machines?"** Avoid it if one machine can hold the model. Communication between machines is slower and there is more to break.

**"Would 3 GPUs work?"** Not with tensor parallelism: 64 attention heads don't divide by 3. Use 2 or 4, or pipeline parallelism.
