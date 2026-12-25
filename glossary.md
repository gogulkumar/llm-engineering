# Every technical word, in plain English

Remember the picture: a helper at a desk, with a huge rulebook, writing answers one word at a time.

| Word | What it means |
|---|---|
| **Autoscaling** | Adding and removing servers automatically. |
| **Batching** | Writing the next word for many people in one trip through the rulebook. |
| **Chunked prefill** | Reading a long message in small bites, so nobody else freezes. |
| **Continuous batching** | People get on and off the bus at every stop. Also called *in-flight batching*. |
| **Decode** | Writing the answer, one word at a time. |
| **Disaggregated serving** | Some GPUs only read, others only write. |
| **FlashAttention** | Same maths, much less running to the storeroom. |
| **Goodput** | How many people a second got an answer fast enough to be useful. |
| **GPU** | The chip that runs the AI. |
| **Inference** | Using a finished AI model to get answers. (Making the model is called *training*.) |
| **ITL** | The gap between one word and the next. |
| **KV cache** | The helper's notes, so it doesn't re-read the chat for every word. |
| **Latency** | How long you wait. |
| **Little's law** | People inside = people arriving × how long they stay. |
| **Load shedding** | Turning some people away so the rest get good service. |
| **Memory bandwidth** | How fast the GPU can flip through the rulebook. |
| **Mixture of experts (MoE)** | A model with many specialists, where each word only sees a few. |
| **p99** | 99 out of 100 people got at least this speed. |
| **PagedAttention** | Giving out desk space in small pieces, instead of a table for 40. |
| **Pipeline parallelism** | Splitting the rulebook by chapter between GPUs. |
| **Preemption** | Kicking someone's notes off the desk because it's full. |
| **Prefill** | Reading your message, before the first word comes out. |
| **Prefix caching** | Keeping notes on a shared beginning, so it's only read once. |
| **Quantization** | Making the rulebook smaller by using fewer digits. |
| **Replica** | A full copy of the model on another GPU. |
| **SLO** | The speed you promise, like "first word in under 1 second". |
| **Speculative decoding** | A small model guesses ahead, and the big one checks. |
| **Tensor parallelism** | Several GPUs sharing every page of the rulebook. |
| **Throughput** | Total work done per second, for everyone together. |
| **Token** | A bit of a word. 1,000 tokens is about 750 words. |
| **TPOT** | Average time for each word of an answer. |
| **TTFT** | How long until the first word appears. |
| **Weights** | The numbers inside the model. The rulebook itself. |
