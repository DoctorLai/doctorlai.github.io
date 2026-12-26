---
slug: teaching-kids-day-602-maximum-number-of-space-partitions-by-n-straight-lines-pizza-cutting-problem-math-dp-recursion
title: "Maximum Number of Space Partitions by N Straight Lines (Pizza Cutting Problem, Math, DP, Recursion)"
description: "Why does a third straight cut sometimes create seven pieces instead of six?"
date: 2023-06-09
updated: 2026-12-26
tags: [Teaching Kids Programming, Geometry, Line arrangements, Plane partitioning, Recurrence relations]
lesson:
  day: 602
  titleZh: "N条直线最大空间分割数(披萨问题)/数学/递归/动态规划算法"
  seconds: 1216
  youtube: "KIdlRHeRQFI"
  bilibili: https://www.bilibili.com/video/BV12m4y1Y7f8/
  xigua: https://www.ixigua.com/7245347912182399547
  helloacm: https://helloacm.com/teaching-kids-programming-maximum-number-of-space-partitions-by-n-straight-lines-pizza-cutting-problem-math-dp-recursion/
  practice: https://leetcode.com/problems/maximum-area-of-a-piece-of-cake-after-horizontal-and-vertical-cuts/
  related: [541, 17]
---

Why does a third straight cut sometimes create seven pieces instead of six?

Arrange two lines to cross. A third line meeting both at distinct points is split into three segments, each dividing another region. The counts grow from 1 to 2, 4 and 7.

For the maximum, each new line must cross every earlier line at a different point inside the region. The nth line then adds n pieces.

The first few totals give us a check on the formula. Start with one region before the first line, then add one more new region per cut than the cut before it.

```python
from itertools import accumulate
print(list(accumulate(range(1, 6), initial=1)))  # [1, 2, 4, 7, 11, 16]
```

Two parallel cuts followed by a third crossing both give only six pieces. The first two missed their chance to intersect. In the cake exercise the cuts are restricted to two directions, so parallel lines are part of the problem.
