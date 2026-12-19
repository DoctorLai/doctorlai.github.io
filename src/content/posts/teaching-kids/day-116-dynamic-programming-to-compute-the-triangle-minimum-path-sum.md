---
slug: teaching-kids-day-116-dynamic-programming-to-compute-the-triangle-minimum-path-sum
title: "Dynamic Programming to Compute the Triangle Minimum Path Sum"
description: "Choosing the smaller child at every step can lead to an expensive finish."
date: 2021-03-15
tags: [Teaching Kids Programming, Dynamic programming]
lesson:
  day: 116
  titleZh: "动态规划算法求最小路径和"
  seconds: 1838
  youtube: "TSuzqtGce9s"
  bilibili: https://www.bilibili.com/video/BV1tv411a7wJ/
  helloacm: https://helloacm.com/teaching-kids-programming-dynamic-programming-algorithm-to-compute-the-triangle-minimum-path-sum/
  leetcode: https://leetcode.com/problems/triangle/
---

Choosing the smaller child at every step can lead to an expensive finish.

Take rows `[2]`, `[3, 4]` and `[9, 9, 1]`. The 3 looks cheaper, but the 4 gives access to the 1. Work upwards to replace the middle row with costs 12 and 5.

The cheapest total is `2 + 5 = 7`. Each cell needs only its two adjacent costs from the row below.

We can work with one row of totals rather than modify the triangle. Each pair of neighbouring totals represents exactly the two possible next steps.

```python
triangle = [[2], [3, 4], [9, 9, 1]]
cost = triangle[-1]
for row in reversed(triangle[:-1]):
    cost = [x + min(cost[i], cost[i + 1]) for i, x in enumerate(row)]
print(cost[0])  # 7
```
