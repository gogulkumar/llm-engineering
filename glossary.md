# Glossary

| Term | Meaning |
|---|---|
| **Batching** | Running several requests in the same GPU step. |
| **Chunked prefill** | Reading a long prompt in pieces so that other answers continue. |
| **Continuous batching** | Letting requests join or leave the batch at every step. Also *in-flight batching*. |
| **Decode** | Writing the answer, one token per step. |
| **Disaggregated serving** | Prefill and decode on separate GPUs. |
| **FlashAttention** | Exact attention computed in tiles, to reduce memory movement. |
| **FP16, FP8** | Number formats using 16 or 8 bits. |
| **Goodput** | Requests per second that met the latency target. |
| **ITL** | Inter-token latency: the gap between streamed tokens. |
| **KV cache** | Saved keys and values for earlier tokens, so they aren't recomputed. |
| **Little's law** | Running at once = arrival rate × time each takes. |
| **Load shedding** | Refusing some work so the rest is served well. |
| **Mixture of experts (MoE)** | A model that uses only some of its weights for each token. |
| **p99** | 99% of requests were at least this fast. |
| **PagedAttention** | Storing the KV cache in small blocks that can be anywhere in memory. |
| **Pipeline parallelism** | Different layers on different GPUs. |
| **Preemption** | Pausing a request and freeing its memory. |
| **Prefill** | Reading the prompt before the first token. |
| **Prefix caching** | Reusing the KV cache of a shared beginning across requests. |
| **Quantization** | Storing numbers with fewer bits. |
| **Replica** | A complete, independent copy of the served model. |
| **SLO** | Service level objective: your target, such as "p99 first token under 1 s". |
| **Speculative decoding** | A cheap draft guesses tokens and the large model checks them together. |
| **Tensor parallelism** | Every layer split across GPUs. |
| **Throughput** | Total tokens or requests per second. |
| **Token** | A piece of text, often part of a word. |
| **TPOT** | Time per output token, usually averaged over a request. |
| **TTFT** | Time to first token. |
