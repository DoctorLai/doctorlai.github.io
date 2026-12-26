---
slug: teaching-kids-day-668-paint-fences-no-3-consecutive-same-colours-bottom-up-dynamic-programming-algorithm
title: "Paint Fences (No 3 Consecutive Same Colours) - Bottom Up Dynamic Programming Algorithm"
description: "A valid fence can end with either one or two posts of its final colour."
date: 2024-02-25
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Fence painting, Tabulation, Recurrence relations]
lesson:
  day: 668
  titleZh: "给栅栏涂油漆(不能3个连续相同颜色)由下自上动态规划算法"
  seconds: 623
  youtube: "0SU338crFUY"
  bilibili: https://www.bilibili.com/video/BV1j6421c7h2/
  xigua: https://www.ixigua.com/7344362752611516968
  helloacm: https://helloacm.com/teaching-kids-programming-paint-fences-no-3-consecutive-same-colours-bottom-up-dynamic-programming-algorithm/
  leetcode: https://leetcode.com/problems/paint-fence/
  related: [667, 100]
---

A valid fence can end with either one or two posts of its final colour.

For `k` colours, let `F(n)` count valid paintings. A final run of one contributes `(k - 1)F(n-1)` and a run of two contributes `(k - 1)F(n-2)` for `n ≥ 3`.

Start with `F(1) = k` and `F(2) = k²`. With two colours the next counts are 6 and 10.

The [previous two counts](/posts/teaching-kids-day-3-computing-fibonacci-numbers-using-3-methods) are sufficient. Advancing them together makes the storage independent of the fence length.

```python
k = 2
previous, current = k, k * k
for length in range(3, 5):
    previous, current = current, (k - 1) * (previous + current)
print(previous, current)  # 6 10
```

For two colours and four posts there are sixteen unrestricted paintings. Four begin with a triple and four end with a triple. The two solid colours [occur in both groups](/posts/teaching-kids-day-588-sum-the-multiples-in-a-range-using-venn-diagram-math-and-bruteforce-algorithm), leaving `16 - 4 - 4 + 2 = 10` valid paintings.
