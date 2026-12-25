"""Capacity calculator: turn a user count into a GPU count, one limit at a time.

    python labs/capacity.py
    python labs/capacity.py --users 5000 --prompt 8000 --cache-hit 0.8

The two per-GPU speeds are ASSUMPTIONS. Replace them with your own benchmark.
Standard library only.
"""
import argparse
import math
from dataclasses import dataclass


@dataclass(frozen=True)
class Model:
    name: str
    params_b: float  # billions of parameters
    layers: int
    kv_heads: int
    head_dim: int

    def weight_gb(self, bytes_per_param=2.0):
        return self.params_b * bytes_per_param

    def kv_bytes_per_token(self, bytes_per_value=2):
        # 2 = one key vector and one value vector, per layer
        return 2 * self.layers * self.kv_heads * self.head_dim * bytes_per_value


MODELS = {
    "8b": Model("Llama 3.1 8B", 8.03, 32, 8, 128),
    "70b": Model("Llama 3.1 70B", 70.6, 80, 8, 128),
}


def in_flight(requests_per_s, seconds_each):
    """Little's law: how many requests are running at the same moment."""
    return requests_per_s * seconds_each


def plan(model, users, msgs_per_min, seconds, prompt, output, gpu_gb=80,
         overhead_gb=8, cache_hit=0.0, prefill_tps=10_000, decode_tps=10_000,
         weight_bytes=2.0):
    rps = users * msgs_per_min / 60
    running = in_flight(rps, seconds)
    kv_gb_each = (prompt + output) * model.kv_bytes_per_token() / 1e9
    kv_room = gpu_gb - overhead_gb - model.weight_gb(weight_bytes)
    if kv_room < kv_gb_each:
        raise ValueError(f"{model.name} leaves {kv_room:.1f} GB for KV cache on "
                         f"{gpu_gb} GB: not enough for one request")
    per_gpu = math.floor(kv_room / kv_gb_each)
    prefill_load = rps * prompt * (1 - cache_hit)
    decode_load = rps * output
    memory_gpus = math.ceil(running / per_gpu)
    # Prefill and decode share the same GPU's time, so their needs add up.
    compute_gpus = math.ceil(prefill_load / prefill_tps + decode_load / decode_tps)
    return dict(rps=rps, running=running, kv_gb_each=kv_gb_each, kv_room=kv_room,
                per_gpu=per_gpu, prefill_load=prefill_load, decode_load=decode_load,
                memory_gpus=memory_gpus, compute_gpus=compute_gpus,
                gpus=max(memory_gpus, compute_gpus))


def main():
    p = argparse.ArgumentParser()
    p.add_argument("--model", choices=MODELS, default="8b")
    p.add_argument("--users", type=float, default=100_000)
    p.add_argument("--msgs-per-min", type=float, default=1)
    p.add_argument("--seconds", type=float, default=10, help="time to finish one answer")
    p.add_argument("--prompt", type=int, default=1500)
    p.add_argument("--output", type=int, default=500)
    p.add_argument("--gpu-gb", type=float, default=80)
    p.add_argument("--overhead-gb", type=float, default=8)
    p.add_argument("--cache-hit", type=float, default=0.0, help="share of prompt tokens reused, 0-1")
    p.add_argument("--prefill-tps", type=float, default=10_000, help="assumed, per GPU")
    p.add_argument("--decode-tps", type=float, default=10_000, help="assumed, per GPU")
    p.add_argument("--weight-bytes", type=float, default=2.0, help="2=FP16, 1=FP8, 0.5=4-bit")
    a = p.parse_args()
    m = MODELS[a.model]
    try:
        r = plan(m, a.users, a.msgs_per_min, a.seconds, a.prompt, a.output, a.gpu_gb,
                 a.overhead_gb, a.cache_hit, a.prefill_tps, a.decode_tps, a.weight_bytes)
    except ValueError as e:
        raise SystemExit(f"Does not fit: {e}")
    print(f"{m.name}, {a.users:,.0f} users")
    print(f"  requests per second        {r['rps']:>12,.0f}")
    print(f"  requests running at once   {r['running']:>12,.0f}")
    print(f"  KV cache per request       {r['kv_gb_each']:>12.2f} GB")
    print(f"  KV room per GPU            {r['kv_room']:>12.1f} GB")
    print(f"  requests that fit per GPU  {r['per_gpu']:>12,}")
    print(f"  prompt tokens/s to process {r['prefill_load']:>12,.0f}")
    print(f"  output tokens/s to produce {r['decode_load']:>12,.0f}")
    print(f"  GPUs needed for memory     {r['memory_gpus']:>12,}")
    print(f"  GPUs needed for compute    {r['compute_gpus']:>12,}   (from assumed speeds)")
    print(f"  => plan around             {r['gpus']:>12,}   before spare capacity")


if __name__ == "__main__":
    main()
