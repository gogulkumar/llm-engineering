# The final project: try it on a real GPU

You can learn everything so far by reading. **This is the part that proves you can do it.**

I couldn't run this myself, because I had no GPU. So there are no results here to copy. They have to be yours.

**You need:** one rented GPU with at least 24 GB, for a few hours. Check the hourly price, set a spending alert, and **switch it off when you're done**. People forget, and it's painful.

## Step 1: guess first

Before you rent anything, write down your guesses for Llama 3.1 8B:

1. How much space do the notes take for each token? (Use the numbers in the model's `config.json`.)
2. How many 1,500-token chats will fit on your GPU?
3. How fast could one person's answer possibly be? (GPU memory speed ÷ model size.)

Don't skip this. Being wrong is where the learning is.

## Step 2: start it up

```bash
uv pip install vllm
vllm serve meta-llama/Llama-3.1-8B-Instruct --max-model-len 8192
```

You need to accept this model's licence on Hugging Face first. Any similar free model is fine too.

When it starts, look for a line with `GPU KV cache size`. That's how many tokens of notes fit. Compare it with guess 2. **Were you off? Work out why.**

## Step 3: push it until it breaks

```bash
for rate in 1 2 4 8 16 32; do
  vllm bench serve \
    --model meta-llama/Llama-3.1-8B-Instruct \
    --dataset-name random --random-input-len 1024 --random-output-len 256 \
    --request-rate $rate --num-prompts $((rate * 60)) \
    --percentile-metrics ttft,tpot,itl --save-result
done
```

This sends 1 message a second for about a minute, then 2, then 4, and so on. Draw a simple chart: messages per second along the bottom, unlucky wait for the first word (p99) up the side. It'll stay flat, then shoot up. That bend is your limit.

Then finish this sentence: *"One GPU can handle ___ messages a second, with the first word in under ___ seconds."*

To check guess 3, run it once with `--max-concurrency 1`, which means one person at a time.

If a command doesn't work, try `vllm bench serve --help`. The options change now and then.

## Step 4: three small experiments

For each one: guess, change **one** thing, measure, explain.

1. **Shared notes.** Give every message the same long beginning, then try fully random ones. Look at `--random-prefix-len` and `--no-enable-prefix-caching`.
2. **Small or big bites.** Try `--max-num-batched-tokens` at 1024, then 16384, with a few very long messages mixed in. Do the words freeze?
3. **Smaller model.** Try an 8-bit version. Is it faster? How much space did you get back? And is it still *right*, on 200 or more questions you can check automatically?

## Step 5: write one page

- What you tried, and on what machine
- What you guessed, and what happened. **Include the ones you got wrong**
- How much one GPU can do, and what a million tokens costs
- What you'd try next

Then put your real speeds into `labs/capacity.py` using `--prefill-tps` and `--decode-tps`, and do the 100,000-user question again with your own numbers.

> "I guessed 60, I got 41, and here's what I'd missed..."

Say that in an interview and people will lean in. A perfect chart won't do that.

## A straight answer about jobs

This won't get you hired on its own. These teams also want strong all-round engineers, and some jobs need deep GPU skills. A good next step is helping one of the free projects: a clear bug report, a fix to the docs, a useful test. Small is fine. Real is what counts.
