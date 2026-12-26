---
slug: teaching-kids-day-141-set-split-algorithm
title: "Set Split Algorithm"
description: "An ordering rule can turn a subset problem into a single cut."
date: 2021-04-09
updated: 2026-12-26
tags: [Teaching Kids Programming, Prefix sums, Set partitioning, Sorting, Equal sums]
lesson:
  day: 141
  titleZh: "集合拆分算法"
  seconds: 1295
  youtube: "yvTL8uiigeg"
  bilibili: https://www.bilibili.com/video/BV1Kf4y1s74v/
  helloacm: https://helloacm.com/teaching-kids-programming-set-split-algorithm/
  practice: https://leetcode.com/problems/partition-equal-subset-sum/
  related: [359, 277]
---

An ordering rule can turn a subset problem into a single cut.

If every number in the first group must be smaller than every number in the second, sort first. In `[1, 2, 3, 6]` the prefix reaches half the total just before 6.

Check that the two values across the cut differ. The equal-sum cut of `[2, 2]` fails that extra condition.

Positivity means the [prefix sum](/posts/teaching-kids-day-38-prefix-sum-algorithm-to-compute-the-interval-sums) grows at every step. Once it exceeds half the total there is no reason to try a later cut, even if the next two values would satisfy the ordering rule.

The [related exercise](/posts/teaching-kids-day-360-find-partition-equal-subset-sum-bottom-up-dynamic-programming-algorithm) drops the ordering rule. In `[1, 2, 3, 4]`, no cut of the sorted list gives two fives, but `{1, 4}` and `{2, 3}` do. That extra freedom changes the algorithm.
