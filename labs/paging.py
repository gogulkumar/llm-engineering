"""Why PagedAttention matters: reserve the maximum, or hand out small blocks?

    python labs/paging.py
"""
import math
import random


def reserve_max(lengths, capacity, max_len):
    """Old way: every request reserves max_len tokens up front."""
    return min(len(lengths), capacity // max_len)


def paged(lengths, capacity, block=16):
    """Paged way: each request holds only the blocks it has filled."""
    free, admitted = capacity // block, 0
    for n in lengths:
        need = math.ceil(n / block)
        if need > free:
            break
        free -= need
        admitted += 1
    return admitted


def main():
    random.seed(1)
    capacity, max_len = 400_000, 8192
    lengths = [random.randint(200, 3000) for _ in range(5000)]
    for name, n in (("reserve max", reserve_max(lengths, capacity, max_len)),
                    ("paged", paged(lengths, capacity))):
        used = sum(lengths[:n])
        print(f"{name:12} {n:4} requests fit, {used / capacity:5.1%} of KV memory holds real tokens")


if __name__ == "__main__":
    main()
