---
slug: teaching-kids-day-596-find-max-number-of-uncrossed-lines-longest-common-subsequence-via-space-optimisation-bottom-up-dynamic-programming-algorithm
title: "Find Max Number of Uncrossed Lines (Longest Common Subsequence) via Space Optimisation Bottom Up Dynamic Programming Algorithm"
description: "How much of an uncrossed-lines table is needed to compute its next row?"
date: 2023-05-22
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Longest common subsequence, Tabulation, Space optimization]
lesson:
  day: 596
  titleZh: "空间优化自下而上动态规划算法求最大未交叉线数(最长公共子序列LCS)"
  seconds: 829
  youtube: "_2LY57bog4o"
  bilibili: https://www.bilibili.com/video/BV1Qo4y1T7oM/
  xigua: https://www.ixigua.com/7237969629316907555
  helloacm: https://helloacm.com/teaching-kids-programming-find-max-number-of-uncrossed-lines-longest-common-subsequence-via-space-optimisation-bottom-up-dynamic-programming-algorithm/
  leetcode: https://leetcode.com/problems/uncrossed-lines/
  related: [594, 593]
---

How much of an uncrossed-lines table is needed to compute its next row?

Each entry reads the previous row, the entry just written to its left and the old diagonal. Keep one row and save the old value before overwriting it, so the next cell still has its diagonal.

Use the shorter list for the row width. Try repeated equal numbers to catch [accidental reuse of the newest entry](/posts/teaching-kids-day-374-0-1-knapsack-space-optimised-dynamic-programming-algorithm).

For `[1]` matched against `[1, 1]`, the answer must stay at one. If an update accidentally uses the already changed cell on its left as the old diagonal, the same first-list item can be counted twice.

Swapping the two input lists reflects the drawing and preserves every possible matching. We can therefore put the shorter list along the stored row without changing the answer.
