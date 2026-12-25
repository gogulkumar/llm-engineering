# How AI apps really work, told as stories

You can build an app with an AI API. Then someone asks: "What happens with 100,000 users?" Or: "Why does it freeze in the middle of a sentence?" Or: "Why did our bill double?" And all you have is "um, add more servers?"

This course fixes that, in plain English.

You'll follow **Arjun**, who builds AI apps and just failed an interview, and his friend **Maya**, who runs AI systems for a living. In every story something goes wrong. Arjun gives a quick answer. It doesn't work. Then they figure it out together.

**What you need:** a little Python, and some experience using an AI API. You don't need to know anything about GPUs.

**About the technical words:** you do need them, because interviewers use them. But here you always get the simple idea first, and the fancy name after.

## How to use this

1. Read [how to answer a scary question](00-the-method.md). It's short, and everything else uses it.
2. Pick a story. **When it says "Stop here", stop, and write your own answer.** If you just read, you'll nod along, and then go blank when someone asks you.
3. Don't get something? Click through to the lesson that explains it.
4. Play with the little programs. Guess what will happen before you press Enter.
5. Try the [practice questions](practice.md) out loud. Then do [the final project](capstone.md).

```mermaid
flowchart LR
    M["Six questions<br/>to ask"] --> S["A story"]
    S -->|"what does that mean?"| C["A lesson"]
    C --> S
    S --> L["Play with<br/>a program"]
    L --> P["Practice<br/>out loud"]
    P --> K["Try it on<br/>a real GPU"]
```

## The scenarios

Read them in any order. Start with the one that sounds most like your life.

| # | The story | What really ran out |
|---|---|---|
| 1 | [The app worked until people used it](scenarios/01-api-rate-limits.md) | The AI company's limit |
| 2 | [100,000 users, the interview question](scenarios/02-hundred-thousand-users.md) | Speed, when it looked like space |
| 3 | [One long document freezes everyone's chat](scenarios/03-long-documents-freeze-chat.md) | Patience: everyone shares one GPU |
| 4 | [Answers stall as conversations grow](scenarios/04-memory-runs-out.md) | Space for people's chats |
| 5 | [The helper who re-reads the manual every time](scenarios/05-agent-with-a-huge-prompt.md) | Speed, wasted on reading the same thing |
| 6 | [Five times the traffic in 20 seconds](scenarios/06-traffic-spike.md) | Time |
| 7 | [The big model that won't fit](scenarios/07-model-does-not-fit.md) | Space for the model, then the people |
| 8 | [Ten million tickets by morning](scenarios/08-overnight-batch.md) | Hours in the night |
| 9 | [The phone assistant with awkward silences](scenarios/09-voice-assistant.md) | The caller's patience |
| 10 | [The bill doubled, the users didn't](scenarios/10-bill-doubled.md) | Money |
| 11 | [GPU at 100%, everyone unhappy](scenarios/11-gpu-at-100-percent.md) | Five different things |
| 12 | [One server dies and takes the rest](scenarios/12-one-server-dies.md) | Breathing room |
| 13 | [Twice as fast, and quietly wrong](scenarios/13-faster-but-worse.md) | Trust |
| 14 | [Should we run our own model?](scenarios/14-api-or-own-gpus.md) | Work to do |

## The lessons

1. [What happens when you press Enter](concepts/01-inside-one-call.md)
2. [The desk fills up: memory and the KV cache](concepts/02-memory-and-kv-cache.md)
3. [Helping many people at once: batching](concepts/03-batching.md)
4. [Stop wasting desk space: paging and shared notes](concepts/04-paging-and-prefix-caching.md)
5. [Three famous speed tricks](concepts/05-making-one-gpu-faster.md)
6. [Why "90% busy" already feels broken](concepts/06-queues-and-latency.md)
7. [Okay, now we can buy more GPUs](concepts/07-many-gpus.md)
8. [The stuff that wakes you up at night](concepts/08-running-it-for-real.md)

Also: [what to read next](reading-guide.md), and [every technical word in plain English](glossary.md).

## The little programs

They run on any laptop. No GPU needed. For the second one and the tests, first run `pip install numpy pytest`.

```bash
python labs/capacity.py        # how many GPUs do I need?
python labs/kv_cache.py        # why taking notes helps so much
python labs/paging.py          # the table-for-40 problem
python labs/batching_sim.py    # five pretend servers to play with
python -m pytest labs
```

## Can you trust the numbers?

- **Real maths:** how much space models and chats take up.
- **From a pretend server:** the results from `batching_sim.py`. Trust *which way wins and why*, not the exact numbers.
- **Guesses:** GPU speeds like "10,000 tokens a second", and all the prices. I say so each time.
- **Made up:** Arjun, Maya and their apps.

These tools change fast. I checked settings and names against vLLM's own docs and code in December 2026.
