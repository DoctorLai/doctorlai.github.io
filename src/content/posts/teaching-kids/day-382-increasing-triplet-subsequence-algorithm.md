---
slug: teaching-kids-day-382-increasing-triplet-subsequence-algorithm
title: "Increasing Triplet Subsequence Algorithm"
description: "Do we need the full longest increasing subsequence to detect three increasing values?"
date: 2022-01-11
updated: 2026-12-26
tags: [Teaching Kids Programming, Greedy algorithms, Increasing triplet, Subsequences, Linear scan]
lesson:
  day: 382
  titleZh: "递增的三元子序列"
  seconds: 835
  youtube: "EQGy2nqyI5Q"
  bilibili: https://www.bilibili.com/video/BV1kY41187JW/
  xigua: https://www.ixigua.com/7052060612716659207
  helloacm: https://helloacm.com/teaching-kids-programming-increasing-triplet-subsequence-algorithm/
  leetcode: https://leetcode.com/problems/increasing-triplet-subsequence/
  related: [322, 108]
---

Do we need the full longest increasing subsequence to detect three increasing values?

Keep the smallest possible first value and the smallest possible end of a pair. In `[2, 5, 1, 6]`, the 1 replaces the first candidate but the earlier pair ending at 5 still exists.

When 6 arrives it completes that pair. Use non-strict replacement tests so equal values cannot manufacture a strict increase.

The two stored numbers are thresholds, not necessarily two neighbours from the input. By the time the second threshold was recorded, a smaller value had already occurred to its left.

```python
def triplet(nums):
    first = second = float("inf")
    for x in nums:
        if x <= first:
            first = x
        elif x <= second:
            second = x
        else:
            return True
    return False


print(triplet([2, 5, 1, 6]), triplet([1, 1, 2]))  # True False
```

The triple [need not occupy three adjacent positions](/posts/teaching-kids-day-105-is-subsequence-algorithm-via-two-pointer). In `[3, 1, 4, 2, 5]` no three neighbours increase together, but the entries at indices 0, 2 and 4 give `3, 4, 5`.
