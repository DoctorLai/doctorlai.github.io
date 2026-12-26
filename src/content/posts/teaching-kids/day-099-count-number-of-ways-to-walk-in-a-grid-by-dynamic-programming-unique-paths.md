---
slug: teaching-kids-day-99-count-number-of-ways-to-walk-in-a-grid-by-dynamic-programming-unique-paths
title: "Count Number of Ways to Walk in a Grid by Dynamic Programming (Unique Paths)"
description: "Every path into a grid cell has one last step."
date: 2021-02-26
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Grid paths, Path counting, Recurrence relations]
lesson:
  day: 99
  titleZh: "动态规划或组合数学算法来数方格里的走法(唯一的路径)"
  seconds: 1812
  youtube: "TwUHdo48tdI"
  bilibili: https://www.bilibili.com/video/BV1xz4y1m7XW/
  helloacm: https://helloacm.com/teaching-kids-programming-count-number-of-ways-to-walk-in-a-grid-using-dynamic-programming-or-combination/
  leetcode: https://leetcode.com/problems/unique-paths/
  related: [116, 661, 595]
---

Every path into a grid cell has one last step.

If moves are only right or down, a path arrives from above or from the left. Initialise the first row and first column to one, then add the two incoming counts at each interior cell.

In a two-row, three-column grid the bottom row becomes 1, 2, 3. Draw the three routes and locate the down step in each.

On a three-by-three grid, a route to the opposite corner contains two down steps and two right steps. [Choosing the two positions](/posts/teaching-kids-day-519-three-algorithms-to-compute-the-combination-number-recursion-dynamic-programming-math) for the down steps is a second way to get the answer.

```python
from math import comb
print(comb(4, 2))  # 6
```

If a cell is blocked, put zero in its entry even when a route reaches the cell immediately above it. Later cells will then count only paths that went around the obstacle.
