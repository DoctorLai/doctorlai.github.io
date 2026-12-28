---
slug: teaching-kids-day-643-0-1-knapsack-length-of-the-longest-subsequence-that-sums-to-target-recursion-plus-memoization-top-down-dynamic-programming
title: "0/1 Knapsack: Length of the Longest Subsequence That Sums to Target (Recursion+Memoization=Top Down Dynamic Programming)"
description: "Different subsequences can reach the same sum with very different lengths."
date: 2023-10-29
updated: 2026-12-28
tags: [Teaching Kids Programming, Dynamic programming, 0/1 knapsack, Subset sum, Memoization]
lesson:
  day: 643
  titleZh: "0/1背包问题: 总和达到目标的最长子序列的长度(递归+记忆式搜索=自顶向下动态规划算法)"
  seconds: 1024
  youtube: "mhN3Ob127EY"
  bilibili: https://www.bilibili.com/video/BV1qC4y1E7YB/
  xigua: https://www.ixigua.com/7301792392116437543
  helloacm: https://helloacm.com/teaching-kids-programming-length-of-the-longest-subsequence-that-sums-to-target-recursionmemoizationtop-down-dynamic-programming/
  leetcode: https://leetcode.com/problems/length-of-the-longest-subsequence-that-sums-to-target/
  related: [372, 359, 374]
---

Different subsequences can reach the same sum with very different lengths.

For `[1, 2, 3, 6]` and target 6, the single 6 works but `1 + 2 + 3` uses three items. At each index compare skipping the value with taking it and solving for the smaller target.

Distinguish an [impossible state](/posts/teaching-kids-day-184-dynamic-programming-to-compute-minimum-number-of-coins) from a successful empty selection. Adding one to a failed branch must not create a valid answer.

Consider `[2, 4]` and target 3. Neither taking 2 nor skipping it leaves a solvable suffix. If failure were recorded as length zero, adding one for the selected 2 would create a convincing but impossible answer.

Equal values at different positions are separate choices. With `[2, 2, 4]` and target 4, keeping the two twos gives length two. [Removing duplicates](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) before the search would leave only the shorter answer.
