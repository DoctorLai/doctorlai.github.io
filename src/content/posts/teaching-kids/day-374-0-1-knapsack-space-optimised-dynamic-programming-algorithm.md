---
slug: teaching-kids-day-374-0-1-knapsack-space-optimised-dynamic-programming-algorithm
title: "0/1 Knapsack Space Optimised Dynamic Programming Algorithm"
description: "One array is enough for 0/1 knapsack if we visit capacities backwards."
date: 2021-12-30
updated: 2026-12-28
tags: [Teaching Kids Programming, Dynamic programming, 0/1 knapsack, Space optimization, Reverse iteration]
lesson:
  day: 374
  titleZh: "0/1背包问题(空间优化的动态规划算法)"
  seconds: 1585
  youtube: "CQE7GOPUEF0"
  bilibili: https://www.bilibili.com/video/BV1kY411h7R5/
  xigua: https://www.ixigua.com/7047607169578959397
  helloacm: https://helloacm.com/teaching-kids-programming-0-1-knapsack-space-optimised-dynamic-programming-algorithm/
  practice: https://leetcode.com/problems/ones-and-zeroes/
  related: [372, 373, 643]
---

One array is enough for 0/1 knapsack if we visit capacities backwards.

Give a bag capacity 4 and just one item weighing 2 and worth 3. Updating capacity 2 before capacity 4 would let the value 3 feed [the same item a second time](/posts/teaching-kids-day-360-find-partition-equal-subset-sum-bottom-up-dynamic-programming-algorithm), producing an impossible 6.

Visit 4 first instead. Every smaller entry used in the update still belongs to the previous round.

In this trace the loop visits capacities 4, 3 and 2. Even the largest capacity can use the single item only once.

```python
best = [0] * 5
weight, value = 2, 3
for capacity in range(4, weight - 1, -1):
    best[capacity] = max(best[capacity], best[capacity - weight] + value)
print(best)  # [0, 0, 3, 3, 3]
```

When the budget has separate slots for zeroes and ones, visit both budgets backwards. A string containing only zeroes leaves the other budget unchanged, so reversing just the ones loop cannot prevent reuse.
