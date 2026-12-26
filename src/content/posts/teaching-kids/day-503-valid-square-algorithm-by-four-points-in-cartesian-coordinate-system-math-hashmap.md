---
slug: teaching-kids-day-503-valid-square-algorithm-by-four-points-in-cartesian-coordinate-system-math-hashmap
title: "Valid Square Algorithm by Four Points in Cartesian Coordinate System (Math, Hashmap)"
description: "Can we recognise a square without knowing the order of its four corners?"
date: 2022-07-28
updated: 2026-12-26
tags: [Teaching Kids Programming, Geometry, Squares, Pairwise distances, Hash tables]
lesson:
  day: 503
  titleZh: "判断平面上四个顶点是否可以组成正方形(笛卡尔坐标系, 数学, 哈希表)"
  seconds: 495
  youtube: "R3MPrv9sQJs"
  bilibili: https://www.bilibili.com/video/BV1bt4y1V7WG/
  xigua: https://www.ixigua.com/7125752861589406245
  helloacm: https://helloacm.com/teaching-kids-programming-valid-square-algorithm-by-four-points-in-cartesian-coordinate-system/
  leetcode: https://leetcode.com/problems/valid-square/
  related: [572, 226]
---

Can we recognise a square without knowing the order of its four corners?

Measure all six squared distances. For `(0, 1)`, `(1, 0)`, `(2, 1)` and `(1, 2)` there are four distances squared of 2 and two of 4.

Require four equal positive sides and two equal diagonals whose squared lengths are [twice the side length squared](/posts/teaching-kids-day-50-pythagorean-theorem-and-algorithm-to-find-pythagorean-numbers). The positivity check rules out four identical points.

Sorting the six measurements removes any dependence on the order of the corners. Using squared lengths also keeps the test exact for integer coordinates.

```python
from itertools import combinations
points = [(0, 1), (1, 0), (2, 1), (1, 2)]
pairs = combinations(points, 2)
print(sorted((x - u)**2 + (y - v)**2 for (x, y), (u, v) in pairs))  # [2, 2, 2, 2, 4, 4]
```

A rectangle with sides 2 and 3 has two equal diagonals, but its squared side lengths are 4, 4, 9 and 9. Checking the diagonals alone would therefore accept a shape that is not a square.
