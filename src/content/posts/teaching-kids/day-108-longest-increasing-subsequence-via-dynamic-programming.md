---
slug: teaching-kids-day-108-longest-increasing-subsequence-via-dynamic-programming
title: "Longest Increasing Subsequence via Dynamic Programming"
description: "An increasing subsequence can keep its best length at each possible ending position."
date: 2021-03-07
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Longest increasing subsequence, Arrays, Sequence reconstruction]
lesson:
  day: 108
  titleZh: "动态规划算法来求最长递增子序列"
  seconds: 1921
  youtube: "PmT7pr3g7Dc"
  bilibili: https://www.bilibili.com/video/BV1xh411Q7cE/
  helloacm: https://helloacm.com/teaching-kids-programming-longest-increasing-subsequence-via-dynamic-programming-algorithm/
  leetcode: https://leetcode.com/problems/longest-increasing-subsequence/
  related: [322, 382, 452]
---

An increasing subsequence can keep its best length at each possible ending position.

In `[3, 1, 2, 5, 4]` the lengths ending at successive items are 1, 1, 2, 3 and 3. For each new item, extend a previous sequence only when its last value is smaller.

Try appending another 4. A strict increase rules out extending the sequence that already ends in 4.

A second table can remember which earlier position supplied each improvement. Start at an index with the largest recorded length and follow those links backwards to recover an actual increasing [subsequence](/posts/teaching-kids-day-105-is-subsequence-algorithm-via-two-pointer).

A large first value need not be part of the answer. In `[9, 1, 2, 3]` the longest chain ending at 9 has length one. Starting again at 1 gives a chain of length three.
