---
slug: teaching-kids-day-699-butterfly-theorem-in-quadrilateral-math-geometry-convex-polygon
title: "Butterfly Theorem in Quadrilateral (Math, Geometry, Convex Polygon)"
description: "A convex quadrilateral's diagonals divide it into four triangles with a surprising area relation."
date: 2024-08-18
updated: 2026-12-26
tags: [Teaching Kids Programming, Geometry, Butterfly theorem, Quadrilaterals, Area ratios]
lesson:
  day: 699
  titleZh: "凹四边形的蝴蝶定理/公式(几何)"
  seconds: 788
  youtube: "s6Ls0sZxp4M"
  bilibili: https://www.bilibili.com/video/BV13GBfYWEdx/
  weibo: https://weibo.com/1858482220/P21g5yySg
  helloacm: https://helloacm.com/teaching-kids-programming-butterfly-theorem-in-quadrilateral-geometry/
  practice: https://leetcode.com/problems/largest-triangle-area/
  related: [570, 572]
---

A convex quadrilateral's diagonals divide it into four triangles with a surprising area relation.

Call the intersection E. Triangles AEB and BEC have bases along AC and share a height from B, so their area ratio is `AE / EC`. Triangles AED and DEC have the same ratio using the height from D.

Cross-multiply: the products of opposite triangle areas agree. If three successive areas are 6, 3 and 5, what must the fourth be?

The first and third areas have product `6 × 5 = 30`, so the other two must multiply to 30 as well. Dividing by the known area 3 gives 10 for the missing triangle. No angle measurement was needed.

If the diagonal AC is bisected at E, the two bases along AC are equal. The triangles with vertex B must then have equal areas, and so must the pair with vertex D. The two pairs need not have the same height.
