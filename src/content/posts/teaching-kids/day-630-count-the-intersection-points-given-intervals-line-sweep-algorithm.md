---
slug: teaching-kids-day-630-count-the-intersection-points-given-intervals-line-sweep-algorithm
title: "Count the Intersection Points Given Intervals (Line Sweep Algorithm)"
description: "How many integer positions are covered by at least one parked car?"
date: 2023-09-15
tags: [Teaching Kids Programming, Prefix sums]
lesson:
  day: 630
  titleZh: "数线段间隔的交点数(线扫描算法)"
  seconds: 1073
  youtube: "HsYiXKRLVAw"
  bilibili: https://www.bilibili.com/video/BV1xC4y1Z7dw/
  xigua: https://www.ixigua.com/7282095139479093796
  helloacm: https://helloacm.com/teaching-kids-programming-count-the-intersection-points-given-intervals-line-sweep-algorithm/
  leetcode: https://leetcode.com/problems/points-that-intersect-with-cars/
---

How many integer positions are covered by at least one parked car?

For inclusive intervals `[1, 4]` and `[3, 6]`, mark starts at 1 and 3 and removals at 5 and 7. The running coverage is positive at six positions, although the individual lengths add to eight.

Count positions with positive coverage rather than adding the coverage itself. This handles any number of overlaps.
