---
slug: teaching-kids-day-594-find-max-number-of-uncrossed-lines-longest-common-subsequence-via-bottom-up-dynamic-programming-algorithm
title: "Find Max Number of Uncrossed Lines (Longest Common Subsequence) via Bottom Up Dynamic Programming Algorithm"
description: "An empty prefix makes the first row and column of the matching table easy."
date: 2023-05-14
tags: [Teaching Kids Programming, Dynamic programming]
lesson:
  day: 594
  titleZh: "自下而上动态规划算法求最大未交叉线数(最长公共子序列LCS)"
  seconds: 912
  youtube: "7evr7LKQyWc"
  bilibili: https://www.bilibili.com/video/BV1Vg4y1c7LY/
  xigua: https://www.ixigua.com/7235619095553671736
  helloacm: https://helloacm.com/teaching-kids-programming-find-max-number-of-uncrossed-lines-longest-common-subsequence-via-bottom-up-dynamic-programming-algorithm/
  leetcode: https://leetcode.com/problems/uncrossed-lines/
---

An empty prefix makes the first row and column of the matching table easy.

Write zero there because no line can touch an empty list. For equal final entries, extend the diagonal result by one. For a mismatch take the larger value above or to the left.

Fill the grid for `[2, 5, 2]` and `[5, 2]`. The lower-right entry should be two.
