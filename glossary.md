# Every technical word, in plain English

Remember the picture: a helper at a desk, with a huge rulebook, writing answers one word at a time.

| Word | What it means |
|---|---|
| **Agent** | An AI that takes several steps and uses tools by itself. |
| **Autoscaling** | Adding and removing servers automatically. |
| **Batching** | Writing the next word for many people in one trip through the rulebook. |
| **Chunk** | A piece of a long page, cut up so it can be searched. |
| **Chunked prefill** | Reading a long message in small bites, so nobody else freezes. |
| **Cold start** | The wait while a sleeping GPU wakes up. |
| **Context window** | How much text the AI can look at in one go. |
| **Continuous batching** | People get on and off the bus at every stop. Also called *in-flight batching*. |
| **Decode** | Writing the answer, one word at a time. |
| **Disaggregated serving** | Some GPUs only read, others only write. |
| **Embedding** | A list of numbers that stands for what a text *means*. |
| **Evals** | Your collection of test questions, run on every change. |
| **Fine-tuning** | Training a finished model a bit more. Good for manners, poor for facts. |
| **FlashAttention** | Same maths, much less running to the storeroom. |
| **Goodput** | How many people a second got an answer fast enough to be useful. |
| **GPU** | The chip that runs the AI. |
| **Hallucination** | When the AI makes something up and sounds sure of it. |
| **Hybrid search** | Searching by meaning *and* by exact words. |
| **Idempotency key** | A receipt number, so that doing something twice only counts once. |
| **Inference** | Using a finished AI model to get answers. (Making the model is called *training*.) |
| **ITL** | The gap between one word and the next. |
| **KV cache** | The helper's notes, so it doesn't re-read the chat for every word. |
| **Latency** | How long you wait. |
| **Little's law** | People inside = people arriving × how long they stay. |
| **LLM judge** | An AI that marks another AI's answers. Check it first. |
| **Load shedding** | Turning some people away so the rest get good service. |
| **LoRA** | A thin booklet of changes for one big shared rulebook. |
| **Memory bandwidth** | How fast the GPU can flip through the rulebook. |
| **Mixture of experts (MoE)** | A model with many specialists, where each word only sees a few. |
| **p99** | 99 out of 100 people got at least this speed. |
| **PagedAttention** | Giving out desk space in small pieces, instead of a table for 40. |
| **Pipeline parallelism** | Splitting the rulebook by chapter between GPUs. |
| **Preemption** | Kicking someone's notes off the desk because it's full. |
| **Prefill** | Reading your message, before the first word comes out. |
| **Prefix caching** | Keeping notes on a shared beginning, so it's only read once. |
| **Prompt injection** | A stranger hiding orders for your AI inside a message. |
| **Quantization** | Making the rulebook smaller by using fewer digits. |
| **RAG** | Looking things up first, then answering. An open-book exam. |
| **Reasoning model** | An AI that writes notes to itself before it answers. |
| **Replica** | A full copy of the model on another GPU. |
| **Reranker** | A careful second look that picks the best search results. |
| **SLO** | The speed you promise, like "first word in under 1 second". |
| **Speculative decoding** | A small model guesses ahead, and the big one checks. |
| **Structured output** | Handing the AI a form to fill in, instead of a blank page. |
| **Tensor parallelism** | Several GPUs sharing every page of the rulebook. |
| **Throughput** | Total work done per second, for everyone together. |
| **Token** | A bit of a word. 1,000 tokens is about 750 words. |
| **TPOT** | Average time for each word of an answer. |
| **TTFT** | How long until the first word appears. |
| **Weights** | The numbers inside the model. The rulebook itself. |
