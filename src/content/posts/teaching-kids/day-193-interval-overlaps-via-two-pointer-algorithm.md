---
slug: teaching-kids-day-193-interval-overlaps-via-two-pointer-algorithm
title: "Interval Overlaps via Two Pointer Algorithm"
description: "Two lists of disjoint intervals can be intersected without comparing every pair."
date: 2021-05-31
updated: 2026-12-26
tags: [Teaching Kids Programming, Two pointers, Intervals, Intersection, Sorted lists]
lesson:
  day: 193
  titleZh: "双指针算法求线段的交集"
  seconds: 716
  youtube: "z2f2cLy15I4"
  bilibili: https://www.bilibili.com/video/BV1Xf4y1b7o7/
  helloacm: https://helloacm.com/teaching-kids-programming-interval-overlaps-via-two-pointer-algorithm/
  practice: https://leetcode.com/problems/interval-list-intersections/
  related: [36, 553]
---

Two lists of disjoint intervals can be intersected without comparing every pair.

Compare `[1, 4]` and `[3, 7]` to get `[3, 4]`. The first interval ends earlier, so move to its successor `[6, 9]` while keeping `[3, 7]`. The next overlap is `[6, 7]`.

Advancing both pointers after the first match would lose that second piece.

If the two intervals finish at the same point, advance both pointers. Neither interval can reach the next one in the opposite list because the intervals in each list are [already disjoint](/posts/teaching-kids-day-469-algorithms-to-check-any-intervals-overlapping-meeting-rooms).

Only the earlier end matters when deciding which interval to retire. The interval that starts first may stretch well past the other one, so advancing by start time can skip a later overlap.
