---
slug: teaching-kids-day-302-progressive-stairs-via-simulation-binary-search-or-math
title: "Progressive Stairs via Simulation - Binary Search or Math"
description: "How many complete staircase rows can eight coins fill?"
date: 2021-10-09
updated: 2026-12-26
tags: [Teaching Kids Programming, Binary search, Triangular numbers, Simulation, Boundary search]
lesson:
  day: 302
  titleZh: "搭建自然数阶梯的仿真, 二分, 和数学算法"
  seconds: 1264
  youtube: "mzwtxqn082o"
  bilibili: https://www.bilibili.com/video/BV1TT4y1o7mh
  xigua: https://www.ixigua.com/7017210703975023141
  helloacm: https://helloacm.com/teaching-kids-programming-build-progressive-stairs-row-by-row-via-simulation-binary-search-or-math-algorithm/
  leetcode: https://leetcode.com/problems/arranging-coins/
  related: [17, 544, 177]
---

How many complete staircase rows can eight coins fill?

Rows of length 1, 2 and 3 consume six coins. The two left over cannot finish row four. The answer is the largest `k` with `k(k + 1) / 2` no greater than the supply.

Try subtracting successive row lengths, then [binary searching](/posts/teaching-kids-day-2-from-linear-search-to-binary-search-algorithm) the same inequality. Test exactly six coins and one fewer.

Test just below and just above a triangular number. The extra coin after a complete row is the start of the next row, not a whole new step.

```python
def stairs(coins):
    rows = 0
    while coins >= rows + 1:
        rows += 1
        coins -= rows
    return rows


print([stairs(c) for c in (5, 6, 7, 10)])  # [2, 3, 3, 4]
```

Subtract the cost of the complete rows to check the remainder. After building `k` rows, there must be at least zero coins left but fewer than `k + 1`, or another row would fit.
