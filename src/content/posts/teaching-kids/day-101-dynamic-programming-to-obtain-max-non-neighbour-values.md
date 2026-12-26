---
slug: teaching-kids-day-101-dynamic-programming-to-obtain-max-non-neighbour-values
title: "Dynamic Programming to Obtain Max Non-Neighbour Values"
description: "Choosing a large number now can block two better neighbours."
date: 2021-02-28
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Non-adjacent sums, Arrays, House Robber]
lesson:
  day: 101
  titleZh: "动态规划算法求解 打家劫舍 问题"
  seconds: 2093
  youtube: "iIt1EYMGbYQ"
  bilibili: https://www.bilibili.com/video/BV1iZ4y1A79V/
  helloacm: https://helloacm.com/teaching-kids-programming-dynamic-programming-algorithms-to-obtain-max-non-neighbour-values/
  practice: https://leetcode.com/problems/house-robber/
  related: [521, 219]
---

Choosing a large number now can block two better neighbours.

In `[6, 10, 6]` the middle choice earns 10, but the ends together earn 12. At each position compare skipping it with adding its value to the best result two positions back.

The best prefix totals are 6, 10 and 12. Only the [last two totals](/posts/teaching-kids-day-3-computing-fibonacci-numbers-using-3-methods) are needed for the next decision.

The first variable holds the best total before the previous house. Both right-hand expressions are evaluated before either variable changes.

```python
two_back = one_back = 0
for amount in [6, 10, 6]:
    two_back, one_back = one_back, max(one_back, two_back + amount)
print(one_back)  # 12
```

Keeping just the two totals answers how much we can collect. To find the houses as well, keep the table and walk backwards. After taking a house, skip its neighbour before making the next decision.
