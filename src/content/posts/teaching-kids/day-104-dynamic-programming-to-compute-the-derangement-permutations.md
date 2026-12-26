---
slug: teaching-kids-day-104-dynamic-programming-to-compute-the-derangement-permutations
title: "Dynamic Programming to Compute the Derangement Permutations"
description: "A derangement puts every item somewhere other than its starting place."
date: 2021-03-03
updated: 2026-12-26
tags: [Teaching Kids Programming, Combinatorics, Derangements, Permutations, Dynamic programming]
lesson:
  day: 104
  titleZh: "动态规划算法求错位排列数(数学, 记忆化递归搜索)"
  seconds: 1501
  youtube: "FtoZMJ59pm0"
  bilibili: https://www.bilibili.com/video/BV11N41197U1/
  helloacm: https://helloacm.com/teaching-kids-programming-dynamic-programming-algorithms-to-compute-the-number-of-derangement-permutations/
  leetcode: https://leetcode.com/problems/find-the-derangement-of-an-array/
  related: [497, 93]
---

A derangement puts every item somewhere other than its starting place.

For three labelled envelopes, the first letter can go into either wrong envelope. Each choice forces one valid completion, giving two derangements.

For `n` letters, consider whether the displaced letter returns the favour or joins a longer cycle. These cases give `(n - 1) × (D(n - 2) + D(n - 1))`, starting with `D(0) = 1` and `D(1) = 0`.

There are nine ways to misplace all four letters. For just four positions we can afford to [test every permutation](/posts/teaching-kids-day-111-recursive-permutation-algorithm) as an independent check on the recurrence.

```python
from itertools import permutations
orders = permutations(range(4))
print(sum(all(i != x for i, x in enumerate(p)) for p in orders))  # 9
```

Four letters give another way to see the nine answers. There are three ways to form two swapping pairs. The other six are single cycles: start at A and put the remaining three letters in any order.
