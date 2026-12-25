"""Simulate one GPU serving many requests under three schedulers.

    python labs/batching_sim.py             # run every experiment
    python labs/batching_sim.py documents   # batching | documents | memory | spike | prefix

The step-time formula is a simple ILLUSTRATIVE model, not a measured GPU:

    step = 8 ms + 0.1 ms per prompt token + 0.05 ms per request generating

Trust the direction and the shape of the results, not the exact values.
Standard library only.
"""
import random
import sys
from collections import deque
from dataclasses import dataclass, field

BASE_MS, PREFILL_MS, DECODE_MS = 8.0, 0.1, 0.05


@dataclass
class Req:
    arrive: float                 # ms
    prompt: int
    output: int
    kind: str = "chat"
    cached: int = 0               # prompt tokens already in the prefix cache
    todo: int = 0                 # prompt tokens still to prefill
    done: int = 0                 # output tokens produced
    times: list = field(default_factory=list)
    preempted: int = 0
    rejected: bool = False

    def __post_init__(self):
        self.todo = self.prompt - self.cached

    @property
    def size(self):               # KV tokens needed once its prompt is processed
        return self.prompt + self.done


def simulate(reqs, policy, max_batch=64, kv_tokens=10**9, budget=512, max_queue=None,
             short_first=False):
    """policy: static | continuous | chunked. Mutates and returns the requests."""
    arrivals = deque(sorted(reqs, key=lambda r: r.arrive))
    for r in arrivals:
        if r.prompt + r.output > kv_tokens:
            raise ValueError("a single request is larger than the KV cache")
    queue, running, now = deque(), [], 0.0
    while arrivals or queue or running:
        if not queue and not running:
            now = max(now, arrivals[0].arrive)
        while arrivals and arrivals[0].arrive <= now:
            r = arrivals.popleft()
            if max_queue is not None and len(queue) >= max_queue:
                r.rejected = True
            else:
                queue.append(r)

        # 1. Admission. Static batching waits for the whole batch to finish.
        if policy != "static" or not running:
            promised = sum(r.size for r in running)
            while queue and len(running) < max_batch:
                need = queue[0].size
                if policy == "static":
                    need = queue[0].prompt + queue[0].output
                if promised + need > kv_tokens:
                    break
                promised += need
                running.append(queue.popleft())

        # 2. Preemption. If the next tokens will not fit, evict the newest.
        if policy != "static":
            while len(running) > 1 and sum(r.size + 1 for r in running) > kv_tokens:
                v = running.pop()
                v.todo = v.size - v.cached   # recompute it all later
                v.preempted += 1
                queue.appendleft(v)

        # 3. Choose the work for this step.
        ready = [r for r in running if r.todo <= 0 and r.done < r.output]
        waiting = [r for r in running if r.todo > 0]
        if short_first:                     # shortest remaining prompt goes first
            waiting.sort(key=lambda r: r.todo)
        if policy == "chunked":
            decode, room, work = ready, max(budget - len(ready), 1), []
            for r in waiting:
                n = min(room, r.todo)
                if n:
                    work.append((r, n))
                    room -= n
        elif waiting:                       # whole prompts first; decodes stall
            decode, work = [], [(r, r.todo) for r in waiting]
        else:
            decode, work = ready, []
        slots = len(running) if policy == "static" and decode else len(decode)
        now += BASE_MS + PREFILL_MS * sum(n for _, n in work) + DECODE_MS * slots

        # 4. Apply results. Finishing a prompt also yields one output token.
        for r, n in work:
            r.todo -= n
        for r in decode + [r for r, _ in work if r.todo == 0]:
            r.done += 1
            r.times.append(now)
        if policy == "static":
            if all(r.done >= r.output for r in running):
                running = []
        else:
            running = [r for r in running if r.done < r.output]
    return reqs


def pct(xs, p):
    xs = sorted(xs)
    return xs[min(len(xs) - 1, int(p * len(xs)))] if xs else float("nan")


def report(reqs, slo_ms=2000):
    ok = [r for r in reqs if not r.rejected]
    ttft = [r.times[0] - r.arrive for r in ok]
    gaps = [b - a for r in ok for a, b in zip(r.times, r.times[1:])]
    span = (max(r.times[-1] for r in ok) - min(r.arrive for r in reqs)) / 1000
    return dict(ttft50=pct(ttft, .5), ttft99=pct(ttft, .99), gap50=pct(gaps, .5),
                gap99=pct(gaps, .99), gapmax=max(gaps, default=0),
                tps=sum(r.output for r in ok) / span,
                good=sum(t <= slo_ms for t in ttft), rejected=len(reqs) - len(ok),
                preempted=sum(r.preempted for r in reqs))


def make(n, rps, prompt, output, seed=0, start=0.0, **kw):
    rng, t, out = random.Random(seed), start, []
    for _ in range(n):
        t += rng.expovariate(rps) * 1000
        out.append(Req(t, rng.randint(*prompt), rng.randint(*output), **kw))
    return out


def show(label, r, *extra):
    print(f"  {label:26} first token p50 {r['ttft50']/1000:6.2f}s p99 {r['ttft99']/1000:6.2f}s"
          f" | token gap p50 {r['gap50']:4.0f}ms max {r['gapmax']:5.0f}ms"
          f" | {r['tps']:5.0f} tok/s" + "".join(f" | {k} {r[k]}" for k in extra))


def batching():
    print("\nBATCHING: 300 chats, 8 per second, answers from 20 to 600 tokens")
    for p in ("static", "continuous"):
        show(p, report(simulate(make(300, 8, (100, 500), (20, 600)), p)))


def documents():
    print("\nDOCUMENTS: 200 short chats, plus 8 documents of 15,000 tokens. Chat users only:")
    for p, b, sf in (("continuous", 0, False), ("chunked", 2048, False),
                     ("chunked", 512, False), ("chunked", 512, True)):
        reqs = make(200, 5, (100, 500), (100, 300)) + make(8, .2, (15000, 15000), (200, 200), 1, kind="doc")
        simulate(reqs, p, budget=b, short_first=sf)
        show(p + (f" {b}" if b else "") + (" + short first" if sf else ""), report([r for r in reqs if r.kind == "chat"]))
        d = report([r for r in reqs if r.kind == "doc"])
        print(f"      (documents: first token p50 {d['ttft50']/1000:.2f}s)")


def memory():
    print("\nMEMORY: same traffic, KV cache of 40,000 tokens, two admission limits")
    for mb in (64, 28):
        reqs = make(200, 6, (500, 1500), (200, 800))
        show(f"max running = {mb}", report(simulate(reqs, "chunked", max_batch=mb, kv_tokens=40_000)), "preempted")


def spike():
    print("\nSPIKE: normal 6/s, then 30/s for 20 seconds, then normal. 'good' = first token within 2s")
    for q in (None, 30):
        reqs = (make(120, 6, (300, 900), (150, 350)) + make(600, 30, (300, 900), (150, 350), 1, 20_000)
                + make(240, 6, (300, 900), (150, 350), 2, 40_000))
        show("queue " + ("unlimited" if q is None else f"limited to {q}"),
             report(simulate(reqs, "chunked", max_queue=q)), "good", "rejected")


def prefix():
    print("\nPREFIX: agent calls with a 6,000-token shared prompt, 1.5 calls per second")
    for c in (0, 6000):
        reqs = make(150, 1.5, (6100, 6500), (50, 150), cached=c)
        show(f"{c} prompt tokens cached", report(simulate(reqs, "chunked")))


EXPERIMENTS = dict(batching=batching, documents=documents, memory=memory, spike=spike, prefix=prefix)

if __name__ == "__main__":
    names = sys.argv[1:] or list(EXPERIMENTS)
    for n in names:
        if n not in EXPERIMENTS:
            sys.exit(f"unknown experiment {n!r}; choose from {', '.join(EXPERIMENTS)}")
        EXPERIMENTS[n]()
