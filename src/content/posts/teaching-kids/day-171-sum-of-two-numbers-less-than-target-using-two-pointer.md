---
slug: teaching-kids-day-171-sum-of-two-numbers-less-than-target-using-two-pointer
title: "Sum of Two Numbers Less Than Target using Two Pointer"
description: "The best pair below a target can be found by moving in two directions."
date: 2021-05-09
updated: 2026-12-26
tags: [Teaching Kids Programming, Two pointers, Pair sums, Sorting, Upper bound]
lesson:
  day: 171
  titleZh: "双指针算法求小于目标的最大两数和"
  seconds: 696
  youtube: "3xUHxU4aNWg"
  bilibili: https://www.bilibili.com/video/BV1A64y1m77a/
  helloacm: https://helloacm.com/teaching-kids-programming-sum-of-two-numbers-less-than-target-using-two-pointer-algorithm/
  practice: https://leetcode.com/problems/two-sum-less-than-k/
  related: [182, 623, 165]
---

The best pair below a target can be found by moving in two directions.

For `[1, 4, 6, 8]` and a strict limit of 11, 1 and 8 give 9. Try a larger left value. The sum 12 is too big, so lower the right value and obtain 10.

Keep the best valid sum seen, not just the final pair inspected.

A pair totalling the limit is not a candidate. With a limit of 10 instead of 11, the pair 4 and 6 stops qualifying, and 1 and 8 take its place.

Once a pair is below the limit, moving the right pointer left can only make that particular sum smaller. Save the pair and [advance the left pointer](/posts/teaching-kids-day-123-two-sum-algorithm-when-array-is-sorted) to see whether we can get closer.
