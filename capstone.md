# Capstone: replace my assumptions with your measurements

Everything so far can be learned by reading. **This is the part that shows you can do it.** I haven't run it on a GPU, so there are no sample results here. The results have to be yours.

**You need:** one rented GPU with 24 GB or more, for a few hours. Check the hourly price first, set a spending alert, and **delete the machine when finished**.

## Step 1: predict (before renting)

Write these down for Llama 3.1 8B in 16-bit, or a similar open model:

1. KV cache per token, from the model's `config.json`.
2. How many 1,500-token conversations fit on your GPU.
3. The decode ceiling for one user: memory bandwidth ÷ weight size.

## Step 2: serve

```bash
uv pip install vllm
vllm serve meta-llama/Llama-3.1-8B-Instruct --max-model-len 8192
```

This model needs its licence accepted on Hugging Face. Any similar open model works too. Find `GPU KV cache size` in the startup log and compare it with prediction 2. **Explain the difference.**

## Step 3: find the breaking point

```bash
for rate in 1 2 4 8 16 32; do
  vllm bench serve \
    --model meta-llama/Llama-3.1-8B-Instruct \
    --dataset-name random --random-input-len 1024 --random-output-len 256 \
    --request-rate $rate --num-prompts $((rate * 60)) \
    --percentile-metrics ttft,tpot,itl --save-result
done
```

Each round sends about a minute of traffic. Plot p99 first-token time against request rate. Find where the line bends. State your capacity as a sentence: *"One GPU handles X requests per second with p99 first token under Y seconds."* Compare "one user" speed with prediction 3 by adding `--max-concurrency 1`.

If a command fails, check `vllm bench serve --help`, because options change between versions.

## Step 4: three experiments

Predict, change **one** thing, measure, explain.

1. **Prefix caching:** compare a shared long prefix with random prompts. For the comparison, look at `--no-enable-prefix-caching` and `--random-prefix-len`.
2. **Chunk size:** `--max-num-batched-tokens` at 1024 and 16384, with a few very long prompts mixed in. Watch p99 token gap and first-token time.
3. **Quantization:** an 8-bit version of the model. Measure speed, memory **and** accuracy on 200 or more questions you can score automatically.

## Step 5: write one page

- The goal, the workload and the exact hardware and versions
- Prediction against result, **including the ones you got wrong**
- Capacity and cost per million tokens
- What you'd try next

Put your measured speeds into `labs/capacity.py` with `--prefill-tps` and `--decode-tps`, and redo the 100,000-user answer.

> "I predicted 60 and measured 41, because I'd ignored..." will impress an experienced interviewer more than a perfect chart.

## What this won't do

It won't get you a job by itself. Inference teams also look for strong general engineering, and some roles need GPU programming or distributed systems depth. A good next step is a small, useful contribution to an open-source engine: a reproducible bug report, a documentation fix or a benchmark.
