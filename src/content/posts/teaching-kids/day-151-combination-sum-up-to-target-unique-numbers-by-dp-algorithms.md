---
slug: teaching-kids-day-151-combination-sum-up-to-target-unique-numbers-by-dp-algorithms
title: "Combination Sum Up to Target (Unique Numbers) by DP Algorithms"
description: "Does 1 + 2 count separately from 2 + 1?"
date: 2021-04-19
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Combination Sum, Ordered sums, Recurrence relations]
lesson:
  day: 151
  titleZh: "无限(unbounded)背包问题之动态规划算法"
  seconds: 1829
  youtube: "XuNk2tOVyio"
  bilibili: https://www.bilibili.com/video/BV1eK4y1o7J7/
  helloacm: https://helloacm.com/teaching-kids-programming-combination-sum-up-to-target-unique-numbers-by-dynamic-programming-algorithms/
  leetcode: https://leetcode.com/problems/combination-sum-iv/
  related: [466, 467, 236]
---

Does `1 + 2` count separately from `2 + 1`?

For choices 1 and 2 and target 3, the [ordered sums](/posts/teaching-kids-day-93-introduction-to-permutation-and-combination) are `1+1+1`, `1+2` and `2+1`. Group them by the last number chosen. Removing that last number leaves a smaller target.

Set the count for zero to one, then visit totals in increasing order. Putting the choice loop outside changes what gets counted.

The inner sum looks at [all possible last moves](/posts/teaching-kids-day-100-climbing-the-stairs-using-dynamic-programming-algorithm). Each reference goes to an earlier table entry because the available numbers are positive.

```python
ways = [1]
for total in range(1, 5):
    ways.append(sum(ways[total - x] for x in (1, 2) if x <= total))
print(ways)  # [1, 1, 2, 3, 5]
```

A zero among the choices would let us insert as many zeroes as we like into any successful sum. Excluding zero explains why the number of ordered answers stays finite.
