---
slug: teaching-kids-day-282-line-sweeping-to-compute-the-most-frequent-number-in-intervals
title: "Line Sweeping to Compute the Most Frequent Number in Intervals"
description: "A sweep can count overlapping integer intervals without visiting every integer."
date: 2021-09-11
tags: [Teaching Kids Programming, Prefix sums]
lesson:
  day: 282
  titleZh: "通过Line Sweeping算法查找线段区间中出现最频的整数"
  seconds: 1047
  youtube: "sDlLQ_GaPWA"
  bilibili: https://www.bilibili.com/video/BV11q4y1N7HG/
  helloacm: https://helloacm.com/teaching-kids-programming-line-sweeping-algorithm-to-compute-the-most-frequent-number-in-intervals/
  practice: https://leetcode.com/problems/points-that-intersect-with-cars/
---

A sweep can count overlapping integer intervals without visiting every integer.

For `[2, 5]` and `[4, 7]`, add one at 2 and 4, then subtract one at 6 and 8. The running count first reaches two at 4.

Place the subtraction after the inclusive endpoint. Process changes at the same coordinate together and update only on a strict improvement to keep the smallest winning coordinate.
