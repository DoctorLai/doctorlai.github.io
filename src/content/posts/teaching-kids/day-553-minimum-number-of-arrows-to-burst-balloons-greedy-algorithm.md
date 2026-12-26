---
slug: teaching-kids-day-553-minimum-number-of-arrows-to-burst-balloons-greedy-algorithm
title: "Minimum Number of Arrows to Burst Balloons (Greedy Algorithm)"
description: "A single point can cover several overlapping closed intervals."
date: 2023-01-07
updated: 2026-12-26
tags: [Teaching Kids Programming, Greedy algorithms, Intervals, Sorting, Minimum coverage]
lesson:
  day: 553
  titleZh: "爆破所有气球所需的最少箭头数(贪心算法)"
  seconds: 866
  youtube: "03D-jTGsIms"
  bilibili: https://www.bilibili.com/video/BV1ge4y1G7c1/
  xigua: https://www.ixigua.com/7187100825230148154
  helloacm: https://helloacm.com/teaching-kids-programming-minimum-number-of-arrows-to-burst-balloons-greedy-algorithm/
  leetcode: https://leetcode.com/problems/minimum-number-of-arrows-to-burst-balloons/
  related: [193, 469, 282]
---

A single point can cover several overlapping closed intervals.

Sort by right endpoint. For `[1, 6]`, `[2, 4]` and `[4, 9]`, place the first point at 4. All three intervals contain it, including the one that begins exactly there.

Move a point covering the earliest finish as far right as that finish. It cannot lose a later-ending interval that it already covered.

Suppose the next interval starts exactly at the last selected point. It is already covered because the intervals are closed. A [strict comparison on that boundary](/posts/teaching-kids-day-533-determine-if-two-events-have-conflict-intersections-of-two-intervals) would add an unnecessary extra point.

Put the first arrow at the earliest right endpoint. Moving it rightwards to that point from anywhere inside the first interval cannot lose another interval it already hit, since none ends any earlier.
