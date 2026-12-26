---
slug: teaching-kids-day-358-longest-strictly-increasing-then-decreasing-sublist
title: "Longest Strictly Increasing Then Decreasing Sublist"
description: "A mountain needs both an uphill run and a downhill run."
date: 2021-12-12
updated: 2026-12-26
tags: [Teaching Kids Programming, Arrays, Mountain arrays, Subarrays, Monotonicity]
lesson:
  day: 358
  titleZh: "最长严格递增然后递减子列表"
  seconds: 820
  youtube: "MUUvxbRjAww"
  bilibili: https://www.bilibili.com/video/BV1EP4y1G7th/
  xigua: https://www.ixigua.com/7040884326002590238
  helloacm: https://helloacm.com/teaching-kids-programming-longest-strictly-increasing-then-decreasing-sublist/
  practice: https://leetcode.com/problems/longest-mountain-in-array/
  related: [218, 528]
---

A mountain needs both an uphill run and a downhill run.

In `[1, 3, 5, 4, 2, 6]` the first five entries form a mountain of length five. The final rise starts a new possibility. A flat step breaks a strictly increasing or decreasing run.

Count the rises ending at a peak and the falls starting there. Include the peak only once.

Neither a purely increasing nor a [purely decreasing array](/posts/teaching-kids-day-68-algorithm-to-check-if-array-is-monotonic) contains a valid peak. Requiring at least one step on each side also rules out using either endpoint as the summit.

Equal neighbours break a strict mountain. In `[1, 3, 3, 2]` either choice of peak leaves a flat step on one side. By contrast `[1, 3, 2]` is a complete three-element mountain.
