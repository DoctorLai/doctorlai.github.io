---
slug: teaching-kids-day-223-number-of-quadruplets-that-sum-target-via-hash-table
title: "Number of Quadruplets That Sum Target via Hash Table"
description: "We can count four-list combinations by joining two tables of pair sums."
date: 2021-06-30
updated: 2026-12-28
tags: [Teaching Kids Programming, Hash tables, Four Sum, Pair sums, Meet in the middle]
lesson:
  day: 223
  titleZh: "求目标和四元组数(哈希表)"
  seconds: 1696
  youtube: "m9Ns7V_Rc6o"
  bilibili: https://www.bilibili.com/video/BV1ah411h75i/
  helloacm: https://helloacm.com/teaching-kids-programming-number-of-quadruplets-that-sum-target-via-hash-table/
  practice: https://leetcode.com/problems/4sum-ii/
  related: [164, 119, 162]
---

We can count four-list combinations by joining two tables of pair sums.

Suppose two different pairs from the first lists sum to 5. A pair from the remaining lists summing to 3 completes both choices for target 8.

Store a [frequency](/posts/teaching-kids-day-251-implement-the-counter-method-in-python) for each first-pair sum. Looking up the complement for each second pair counts all index choices, including repeated values that a set would lose.

If the other side also has three pairs making 3, those two pairs making 5 can be combined in six ways. [Multiplying counts](/posts/teaching-kids-day-499-introduction-to-cartesian-product-math) is what lets us work with sums without listing each quadruple.

For a zero target, store just the first table. Whenever a pair from the other two lists sums to `s`, add the frequency of `-s` to the answer. A pair worth 7 needs partners worth `-7`.
