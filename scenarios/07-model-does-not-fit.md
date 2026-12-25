# Scenario 7: the big model that won't fit

**The app:** it checks contracts. The lawyers say the small model isn't good enough.
**What you'll learn:** fitting the model in is not the same as being able to use it.

## What happened

Arjun tries the big one, Llama 3.1 70B, on his 80 GB GPU. It won't even load. So he rents a second GPU. It loads! He celebrates. Then the fifth person logs in and has to wait.

**Arjun's first answer:** "But the model is 141 GB and I have 160 GB. It fits!"

*Stop here. Where did the space go?*

## Let's work it out

![The full-size model fills the room and leaves space for 4 people. The half-size model leaves space for 111.](../images/13-sofa.png)

It's like buying a sofa that fits your living room exactly, wall to wall. Great. Now where do people stand?

**What are we really asking?** How many people at once? Say 40, with 2,000 tokens each. And do we truly need the big model?

**How much work is it?** The AI keeps notes on each person's chat. On this model that's 0.66 GB each, so 40 people need about 26 GB, *on top of* the model.

| Setup | Model takes | Left for people | How many fit |
|---|---|---|---|
| 1 GPU, full size | 141 GB | nothing | Won't load |
| 2 GPUs, full size | 141 GB | 2.8 GB | **4** |
| 2 GPUs, half size (8-bit) | 71 GB | 73 GB | 111 |
| 1 GPU, quarter size (4-bit) | 35 GB | 37 GB | 55 |
| 4 GPUs, full size | 141 GB | 147 GB | 223 |

"Half size" means storing the model's numbers with fewer digits. It's called [quantization](../concepts/05-making-one-gpu-faster.md).

**What runs out first?** Space. First for the model, then for the people.

**What's the cheapest fix?**

```mermaid
flowchart TD
    A{"Do we really need<br/>the big model?"} -->|"No, a medium one<br/>passed our test"| S["Use the medium one"]
    A -->|"Yes, we tested"| B{"Is the half-size version<br/>good enough for the lawyers?"}
    B -->|yes| C["2 GPUs"]
    B -->|no| D["4 GPUs, full size"]
    C --> E["More people later?<br/>Copy the whole setup"]
    D --> E
```

Two GPUs with the half-size model fit 111 people, and we need 40. Lovely. One GPU with the quarter-size model also has room and costs half as much, but it's more likely to make mistakes. With contracts, start with half size. Let quarter size prove itself first.

Try it:

```bash
python labs/capacity.py --model 70b --gpu-gb 160 --overhead-gb 16 --weight-bytes 1 --users 240
```

**What do we give up?** The two GPUs work as one team. If either breaks, both stop. So you'll want a second team as backup.

**How will we know it worked?** Take the lawyers' own old contracts and run them through each version. Check the answers first, then the speed.

## If they keep asking

**"How fast can one person's answer be?"** With 4 strong GPUs (H100s) and the full-size model, about 95 tokens a second at the very best. Real life is slower, because the GPUs spend time talking to each other.

**"Could we split it over two machines?"** Only if you have to. Talking between machines is slower, and there's more that can break.

**"What about 3 GPUs?"** Not if they share every page. This model's work comes in 64 equal pieces, and 64 doesn't divide by 3. Use 2 or 4.
