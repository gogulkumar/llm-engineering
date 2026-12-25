# What to read next

The original post gave you a pile of links. If you open vLLM's code and start at the top, you'll give up by lunch. So here's an order, and one question to keep in your head for each.

## The papers

Read the introduction, the main picture and the results. Skip the scary maths for now. That's fine, plenty of people do.

| Order | Paper | The question it answers |
|---|---|---|
| 1 | Orca (2022), *A Distributed Serving System for Transformer-Based Generative Models* | Why let people on and off the bus at every stop? |
| 2 | [PagedAttention / vLLM](https://arxiv.org/abs/2309.06180) | Who was sitting at a table for 40? |
| 3 | [FlashAttention](https://arxiv.org/abs/2205.14135) | How can the same maths go faster? |
| 4 | [Sarathi-Serve](https://arxiv.org/abs/2403.02310) | How do you stop one long document freezing everyone? |
| 5 | [SGLang](https://arxiv.org/abs/2312.07104) | How do you spot shared beginnings automatically? |
| 6 | [Speculative decoding](https://arxiv.org/abs/2302.01318) | Why doesn't guessing make the answers worse? |
| 7 | [DistServe](https://arxiv.org/abs/2401.09670) | When should reading and writing be on separate GPUs? |

**When a paper says "4 times faster", ask: faster than what?** It's always compared with what existed back then, on tests they picked.

## The code

### [vLLM](https://github.com/vllm-project/vllm): start here
A very popular AI server, and the part that decides who goes next is quite readable.

1. `docs/configuration/optimization.md`: the settings, and what each one fixes.
2. `docs/design/prefix_caching.md`: how shared notes work.
3. `vllm/v1/core/sched/scheduler.py`: find `schedule()`. This decides who gets served. Can you spot where someone gets kicked out?
4. `vllm/v1/core/kv_cache_manager.py`: find `allocate_slots()`. What happens when the desk is full?

Watch out: `docs/design/paged_attention.md` describes old code, and says so at the top. Lots of blog posts are just as old and *don't* say so.

### [SGLang](https://github.com/sgl-project/sglang)
Known for being clever about shared beginnings, so it's good for agents. Look at `python/sglang/srt/mem_cache/radix_cache.py`. It does the same job as vLLM's shared notes, in a different way.

### [TensorRT-LLM](https://github.com/NVIDIA/TensorRT-LLM)
NVIDIA's own, for NVIDIA GPUs. Start with `docs/source/overview.md`.

**"Which one is fastest?"** It depends on your model, your GPU and your users. Test it yourself. Be careful with anyone who answers in one word.

## A course

[Stanford CS336](https://cs336.stanford.edu/) teaches you to build a language model from nothing. It's excellent, and it's hard. The parts closest to this course are the "systems" homework and the lecture on inference. It's mostly about *making* models, not *running* them, so do the final project here first.

## A plan, if you like one

| Week | What to do |
|---|---|
| 1 | The six questions. Lessons 1 and 2. Scenarios 1 and 2. |
| 2 | Lessons 3 and 4. Scenarios 3, 4 and 5. The vLLM paper. |
| 3 | Lessons 5 and 6. Scenarios 6, 7 and 9. Look at `schedule()`. |
| 4 | Lessons 7 and 8. Scenarios 8, 10, 11 and 12. |
| 5 | Scenarios 13 and 14. Practice questions, out loud. |
| 6 | The final project, and your one page. |

Enjoyed that? Keep going with the second notebook, about five stories a week:

| Week | What to do |
|---|---|
| 7 | When it's wrong: scenarios 15, 16, 17, 33 and 26. |
| 8 | When it does something it shouldn't: scenarios 18, 19, 20 and 29. |
| 9 | When the whole thing fails: scenarios 21, 22, 23, 24 and 28. |
| 10 | Money, languages and people: scenarios 25, 27, 30, 31, 32 and 34. |
