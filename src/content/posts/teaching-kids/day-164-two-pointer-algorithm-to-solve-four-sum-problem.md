---
slug: teaching-kids-day-164-two-pointer-algorithm-to-solve-four-sum-problem
title: "Two Pointer Algorithm to Solve Four Sum Problem"
description: "Sorting replaces the last two loops of a Four Sum search with a single walk."
date: 2021-05-02
updated: 2026-12-26
tags: [Teaching Kids Programming, Two pointers, Four Sum, Sorting, Pair sums]
lesson:
  day: 164
  titleZh: "双指针找四数之和"
  seconds: 1177
  youtube: "znDKgtfTHx8"
  bilibili: https://www.bilibili.com/video/BV1ao4y127Pr/
  helloacm: https://helloacm.com/teaching-kids-programming-two-pointer-algorithm-to-solve-four-sum-problem/
  practice: https://leetcode.com/problems/4sum/
  related: [162, 124, 223]
---

Sorting replaces the last two loops of a Four Sum search with a single walk.

For target zero in `[-2, -1, 0, 0, 1, 2]`, fix -2 and -1. The [remaining pair](/posts/teaching-kids-day-123-two-sum-algorithm-when-array-is-sorted) must total 3. Start at the ends of the unused suffix and move inward until 1 meets 2.

Skip equal choices at the same depth if the answer requires unique value combinations.

There are two outer choices and a linear walk for each pair, giving [cubic time](/posts/teaching-kids-day-18-introduction-to-algorithmic-complexity) after sorting. The tempting fourth loop disappears because each pointer can move across the remaining suffix only once.

For four equal values of 2 and target 8, the four indices must still be different. Start the left pointer just after the second fixed index and stop before it meets the right pointer.
