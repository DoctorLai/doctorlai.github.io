---
slug: teaching-kids-day-182-lowest-sum-of-pair-larger-than-target-via-two-pointer
title: "Lowest Sum of Pair Larger than Target via Two Pointer"
description: "A sum just above the target needs the opposite comparison from a sum just below it."
date: 2021-05-20
updated: 2026-12-26
tags: [Teaching Kids Programming, Two pointers, Pair sums, Sorting, Lower bound]
lesson:
  day: 182
  titleZh: "双指针算法求大于目标的最小两数和"
  seconds: 582
  youtube: "C9j513UjUXg"
  bilibili: https://www.bilibili.com/video/BV1yK4y197kL/
  helloacm: https://helloacm.com/teaching-kids-programming-lowest-sum-of-pair-larger-than-target-via-two-pointer/
  practice: https://leetcode.com/problems/two-sum-less-than-k/
  related: [171, 623]
---

A sum just above the target needs the opposite comparison from a sum just below it.

Look for the least sum greater than 10 in `[1, 4, 6, 8]`. The outer sum 9 is too small. [Moving the left pointer forward](/posts/teaching-kids-day-123-two-sum-algorithm-when-array-is-sorted) gives 12, a candidate. Moving the right pointer back gives 10, which fails the strict test.

Keep 12. Equality would have changed the answer.

Try a limit greater than every possible pair sum. If no pair qualifies, the loop should leave a distinct [“not found” result](/posts/teaching-kids-day-565-the-find-function-algorithm-for-a-list-tuple-in-python-find-vs-index) rather than returning the largest pair it happened to inspect.

To reuse a solver for the largest sum below a limit, negate the numbers and the limit before sorting. A sum of 12 just above 11 becomes `-12` just below `-11`. Negate the result once more to recover the original sum.
