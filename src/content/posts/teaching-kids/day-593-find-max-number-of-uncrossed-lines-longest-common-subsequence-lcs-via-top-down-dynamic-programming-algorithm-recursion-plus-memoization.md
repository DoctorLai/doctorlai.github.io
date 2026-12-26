---
slug: teaching-kids-day-593-find-max-number-of-uncrossed-lines-longest-common-subsequence-lcs-via-top-down-dynamic-programming-algorithm-recursion-plus-memoization
title: "Find Max Number of Uncrossed Lines (Longest Common Subsequence LCS) via Top Down Dynamic Programming Algorithm (Recursion + Memoization)"
description: "Why are uncrossed matching lines a longest common subsequence?"
date: 2023-05-13
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Longest common subsequence, Recursion, Memoization]
lesson:
  day: 593
  titleZh: "自上而下的动态规划算法(递归+记忆化搜索)最大未交叉线数(最长公共子序列LCS)"
  seconds: 959
  youtube: "6Mvy-AUfxG8"
  bilibili: https://www.bilibili.com/video/BV1zh4y1t7eP/
  xigua: https://www.ixigua.com/7234272710094750268
  helloacm: https://helloacm.com/teaching-kids-programming-find-max-number-of-uncrossed-lines-via-top-down-dynamic-programming-algorithm-recursion-memoziation/
  leetcode: https://leetcode.com/problems/uncrossed-lines/
  related: [594, 596]
---

Why are uncrossed matching lines a longest common subsequence?

For `[1, 4, 2]` and `[1, 2, 4]`, the first 1s can be paired. Matching both 4 and 2 afterwards would reverse their order and cross the lines.

Use two starting indices. Equal entries can advance together for one match; otherwise try skipping one side or the other. [Cache each pair](/posts/teaching-kids-day-680-the-cache-function-decorator-in-python) of indices.

Matching the first 1s leaves `[4, 2]` and `[2, 4]`. Either 4 or 2 can supply one more line, so the best count is two. The drawing need not be unique even when the maximum is fixed.

A pair of matching positions divides the drawing. Once we use that pair, every later line must begin and end to its right. Keeping the two next available indices is enough to describe the remaining choices.
