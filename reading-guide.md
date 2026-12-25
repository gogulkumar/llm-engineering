# Reading guide

The original post gives you a list of links. Reading vLLM from top to bottom is a good way to quit. This is an order, with a question to answer for each.

## Papers

Read the introduction, the main diagram and the evaluation first. Skip proofs until you need them.

| Order | Paper | Read it to answer |
|---|---|---|
| 1 | Orca (OSDI 2022), *A Distributed Serving System for Transformer-Based Generative Models* | Why should a batch change at every step? |
| 2 | [PagedAttention / vLLM](https://arxiv.org/abs/2309.06180) | Where was KV memory being wasted? |
| 3 | [FlashAttention](https://arxiv.org/abs/2205.14135) | Why can the same arithmetic run faster? |
| 4 | [Sarathi-Serve](https://arxiv.org/abs/2403.02310) | How do you stop prefill from freezing decode? |
| 5 | [SGLang](https://arxiv.org/abs/2312.07104) | How do you find shared prefixes automatically? |
| 6 | [Speculative decoding](https://arxiv.org/abs/2302.01318) | Why does guessing not change the output distribution? |
| 7 | [DistServe](https://arxiv.org/abs/2401.09670) | When is separating prefill and decode worth it? |

**Read speedups with care.** Each compares with systems that existed at the time, on chosen workloads. Always ask: *faster than what, doing what?*

## Code

### [vLLM](https://github.com/vllm-project/vllm)
Broad model and hardware support, and very readable scheduling code. Start here.

1. `docs/configuration/optimization.md`: settings and the problems they solve.
2. `docs/design/prefix_caching.md`: how blocks are identified and evicted.
3. `vllm/v1/core/sched/scheduler.py`, method `schedule()`: running requests first, then waiting ones. Find where it preempts.
4. `vllm/v1/core/kv_cache_manager.py`, `allocate_slots()`: what happens when there are no free blocks?

`docs/design/paged_attention.md` describes old code and says so at the top. Many blog posts don't.

### [SGLang](https://github.com/sgl-project/sglang)
Known for prefix reuse, with a focus on agents and large-scale serving. Read `python/sglang/srt/mem_cache/radix_cache.py` and compare its tree with vLLM's hashes.

### [TensorRT-LLM](https://github.com/NVIDIA/TensorRT-LLM)
NVIDIA's own library, for NVIDIA GPUs. Start with `docs/source/overview.md` and the pages it links on paged attention and scheduling.

**Which is fastest?** It depends on model, hardware, traffic and version. Benchmark your own workload. Treat anyone with a one-word answer carefully.

## Course

[Stanford CS336, Language Modeling from Scratch](https://cs336.stanford.edu/). The systems assignment and inference lecture are the relevant parts. It's demanding and mostly about *building* models, so do the capstone here first if serving is your goal.

## A six-week plan

| Week | Do |
|---|---|
| 1 | Method, concepts 1 and 2, scenarios 1 and 2. Orca paper. |
| 2 | Concepts 3 and 4, scenarios 3, 4 and 5. PagedAttention paper. |
| 3 | Concepts 5 and 6, scenarios 6, 7 and 9. vLLM's `schedule()`. |
| 4 | Concepts 7 and 8, scenarios 8, 10, 11 and 12. |
| 5 | Scenarios 13 and 14. Practice questions aloud. |
| 6 | Capstone and one-page write-up. |
