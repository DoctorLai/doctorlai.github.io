---
slug: teaching-kids-day-396-index-with-equal-left-and-right-sums-prefix-and-suffix-sum-algorithm
title: "Index with Equal Left and Right Sums (Prefix and Suffix Sum Algorithm)"
description: "An equilibrium index balances everything strictly to its left and right."
date: 2022-01-30
updated: 2026-12-26
tags: [Teaching Kids Programming, Prefix sums, Equilibrium index, Suffix sums, Arrays]
lesson:
  day: 396
  titleZh: "左右和相等的索引(前缀和后缀和算法)"
  seconds: 1439
  youtube: "Mv8eKaenb4E"
  bilibili: https://www.bilibili.com/video/BV1PR4y1M7j1/
  xigua: https://www.ixigua.com/7059114808783667742
  helloacm: https://helloacm.com/teaching-kids-programming-index-with-equal-left-and-right-sums-prefix-and-suffix-sum-algorithm/
  practice: https://leetcode.com/problems/find-pivot-index/
  related: [277, 493]
---

An equilibrium index balances everything strictly to its left and right.

In `[1, 7, 3, 6, 5, 6]`, the 6 at index 3 has 11 on each side. The middle value itself belongs to neither sum.

Start the right sum at the total. Subtract the current value, compare the two sides, then add it to the left. This order also handles a pivot at index zero.

The left and right totals need not be positive. In `[2, -1, 1]` the first index works: the empty left side and the two entries on the right both sum to zero.

If the [left sum](/posts/teaching-kids-day-38-prefix-sum-algorithm-to-compute-the-interval-sums) is `s` and the current value is `x`, the whole array must total `2s + x` at a pivot. This gives a one-scan check once the total is known, without storing a suffix array.
