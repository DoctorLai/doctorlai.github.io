---
slug: teaching-kids-day-665-n-repeated-element-in-size-2n-array-random-algorithm
title: "N-Repeated Element in Size 2N Array (Random Algorithm)"
description: "How often will two randomly chosen positions show the same repeated value?"
date: 2024-02-11
updated: 2026-12-26
tags: [Teaching Kids Programming, Probability, Arrays, Duplicate detection, Random sampling]
lesson:
  day: 665
  titleZh: "大小为2N的数组中的N重复元素(随机算法)"
  seconds: 670
  youtube: "k1cHtcyqN2M"
  bilibili: https://www.bilibili.com/video/BV1Gt421b7qU/
  xigua: https://www.ixigua.com/7337275368287502859
  helloacm: https://helloacm.com/teaching-kids-programming-n-repeated-element-in-size-2n-array-random-algorithm/
  leetcode: https://leetcode.com/problems/n-repeated-element-in-size-2n-array/
  related: [316, 664, 312]
---

How often will two randomly chosen positions show the same repeated value?

For six entries with three copies of 8, the first random position shows 8 with probability `3/6`. The second distinct position then shows 8 with probability `2/5`. The success probability is one fifth per trial.

A successful match is conclusive, but random trials have no fixed finishing time. Compare with a [deterministic scan](/posts/teaching-kids-day-662-n-repeated-element-in-size-2n-array-hash-map-set).

We can check the probability without relying on a lucky run of the random generator. Count all [unordered pairs of positions](/posts/teaching-kids-day-519-three-algorithms-to-compute-the-combination-number-recursion-dynamic-programming-math) and then just the pairs whose entries match.

```python
from itertools import combinations
from fractions import Fraction
pairs = list(combinations([8, 1, 8, 2, 8, 3], 2))
print(Fraction(sum(a == b for a, b in pairs), len(pairs)))  # 1/5
```

With independent trials and success probability one fifth, the chance of missing twice is `4/5 × 4/5 = 16/25`. Even five trials can all miss, so a fixed trial limit needs a way to finish the search.
