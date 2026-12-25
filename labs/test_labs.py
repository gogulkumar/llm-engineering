"""python -m pytest labs"""
import copy
import math

import numpy as np
import pytest

import batching_sim as sim
import capacity
import kv_cache
import paging


def test_kv_bytes_match_hand_calculation():
    assert capacity.MODELS["8b"].kv_bytes_per_token() == 2 * 32 * 8 * 128 * 2 == 131_072
    assert capacity.MODELS["70b"].kv_bytes_per_token() == 327_680


def test_capacity_matches_the_lesson():
    r = capacity.plan(capacity.MODELS["8b"], 100_000, 1, 10, 1500, 500)
    assert (r["per_gpu"], r["memory_gpus"], r["compute_gpus"]) == (213, 79, 334)


def test_model_that_does_not_fit_is_refused():
    with pytest.raises(ValueError):
        capacity.plan(capacity.MODELS["70b"], 1, 1, 1, 100, 100)


def test_cache_changes_work_but_not_output():
    prompt = np.random.default_rng(1).normal(size=(50, kv_cache.DIM))
    slow, slow_work = kv_cache.generate(prompt, 20, False)
    fast, fast_work = kv_cache.generate(prompt, 20, True)
    assert np.allclose(slow, fast)
    assert fast_work == 50 + 19 and slow_work == sum(50 + i for i in range(20))


def test_paging_fits_more():
    lengths = [500] * 1000
    assert paging.paged(lengths, 100_000) > paging.reserve_max(lengths, 100_000, 8192)
    assert paging.paged(lengths, 100_000) == (100_000 // 16) // math.ceil(500 / 16)


TRAFFIC = sim.make(80, 6, (100, 900), (20, 300))


@pytest.mark.parametrize("policy", ["static", "continuous", "chunked"])
@pytest.mark.parametrize("kv", [10**9, 4000])
def test_every_request_finishes_with_every_token(policy, kv):
    done = sim.simulate(copy.deepcopy(TRAFFIC), policy, kv_tokens=kv)
    for r in done:
        assert len(r.times) == r.output == r.done
        assert r.times == sorted(r.times) and r.times[0] > r.arrive


def test_small_kv_cache_causes_preemption():
    assert sum(r.preempted for r in sim.simulate(copy.deepcopy(TRAFFIC), "chunked", kv_tokens=4000))


def test_one_request_by_hand():
    r, = sim.simulate([sim.Req(0, 100, 3)], "continuous")
    assert r.times == pytest.approx([18.0, 26.05, 34.1])


def test_chunking_shrinks_the_worst_freeze():
    def worst(policy):
        reqs = [sim.Req(0, 50, 200), sim.Req(100, 15_000, 10)]
        sim.simulate(reqs, policy)
        return max(b - a for a, b in zip(reqs[0].times, reqs[0].times[1:]))
    assert worst("chunked") < 100 < 1500 < worst("continuous")


def test_queue_limit_rejects_and_the_rest_finish():
    done = sim.simulate(sim.make(300, 60, (300, 900), (150, 350)), "chunked", max_queue=5)
    assert any(r.rejected for r in done)
    assert all(r.rejected or r.done == r.output for r in done)
