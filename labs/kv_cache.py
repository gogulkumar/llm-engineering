"""A toy one-layer attention model, with and without a KV cache.

Proves two things: the outputs are identical, and the work is not.

    pip install numpy && python labs/kv_cache.py
"""
import numpy as np

DIM = 32
rng = np.random.default_rng(0)
WQ, WK, WV = (rng.normal(size=(DIM, DIM)) / DIM**0.5 for _ in range(3))


def attend(q, keys, values):
    scores = keys @ q / DIM**0.5
    w = np.exp(scores - scores.max())
    return (w / w.sum()) @ values


def generate(prompt, steps, use_cache):
    """Return (outputs, token projections computed). Each output is fed back in."""
    seq = [x for x in prompt]
    keys, values = [], []
    outputs, projected = [], 0
    for _ in range(steps):
        if not use_cache:
            keys, values = [], []          # forget everything, start again
        for x in seq[len(keys):]:          # only tokens not already cached
            keys.append(WK @ x)
            values.append(WV @ x)
            projected += 1
        out = attend(WQ @ seq[-1], np.array(keys), np.array(values))
        outputs.append(out)
        seq.append(out)
    return np.array(outputs), projected


def main():
    prompt = rng.normal(size=(200, DIM))
    slow, slow_work = generate(prompt, 100, use_cache=False)
    fast, fast_work = generate(prompt, 100, use_cache=True)
    print("same outputs:            ", np.allclose(slow, fast))
    print(f"K/V computed, no cache:   {slow_work:,}")
    print(f"K/V computed, with cache: {fast_work:,}")
    print(f"ratio:                    {slow_work / fast_work:.0f}x")


if __name__ == "__main__":
    main()
