---
slug: teaching-kids-day-707-introduction-to-combinatorial-mathematics-1-pascal-triangle-binomial
title: "Introduction to Combinatorial Mathematics 1 (Pascal Triangle/Binomial)"
description: "Why does adding two neighbouring entries in Pascal's triangle count combinations?"
date: 2025-05-18
updated: 2026-12-26
tags: [Teaching Kids Programming, Combinatorics, Pascal's triangle, Binomial coefficients, Combinations]
lesson:
  day: 707
  titleZh: "组合数学: 简介一(帕斯卡三角/二项式系数)"
  seconds: 1414
  youtube: "2zaKqIxqWwg"
  bilibili: https://www.bilibili.com/video/BV1p5CUBJEj7/
  weibo: https://weibo.com/1858482220/Qdr06islt
  facebook: https://www.facebook.com/reel/677714608509454
  helloacm: https://helloacm.com/teaching-kids-programming-introduction-to-combinatorial-mathematics-1/
  justyy: https://justyy.com/archives/70410
  practice: https://leetcode.com/problems/pascals-triangle/
  related: [52, 519, 708]
---

Why does adding two neighbouring entries in Pascal's triangle count combinations?

Choose two children from a group of five. If one particular child is included, four choices remain for the partner. Otherwise choose two from the other four, giving six choices. The total is ten.

In symbols this is `C(5, 2) = C(4, 1) + C(4, 2)`. The same ten appears as the coefficient of the squared term in the expansion of `(1 + x)⁵`.

Try the complementary choice of three children instead of two. Leaving two people out determines the same group as choosing the other three, which explains the symmetry of a row of Pascal's triangle.

```python
from math import comb
print([comb(5, k) for k in range(6)])  # [1, 5, 10, 10, 5, 1]
```

Add the numbers across the row for five children. Each child can be [in or out of a group](/posts/teaching-kids-day-433-finding-all-subsets-via-backtracking-algorithm-recursion-depth-first-search), giving `2^5 = 32` groups altogether. The six entries split those groups by size, from zero to five.
