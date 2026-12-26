---
slug: teaching-kids-day-661-count-out-of-boundary-path-via-top-down-dynamic-programming-algorithm-recursion-with-memoization-depth-first-search
title: "Count Out of Boundary Path via Top Down Dynamic Programming Algorithm (Recursion with Memoization/Depth First Search)"
description: "How many different ways can a walker leave a grid within a move budget?"
date: 2024-01-26
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Grid paths, Path counting, Memoization]
lesson:
  day: 661
  titleZh: "自上而下动态规划算法计算出边界路径/带记忆的递归/深度优先搜索"
  seconds: 691
  youtube: "iMN75IbnAvo"
  bilibili: https://www.bilibili.com/video/BV1X7421K7zd/
  xigua: https://www.ixigua.com/7330624084386480651
  helloacm: https://helloacm.com/teaching-kids-programming-count-out-of-boundary-path-via-top-down-dynamic-programming-algorithm-recursion-with-memoization/
  leetcode: https://leetcode.com/problems/out-of-boundary-paths/
  related: [638, 99, 551]
---

How many different ways can a walker leave a grid within a move budget?

From a corner of a two-by-two grid, two moves lead out immediately. The other two reach corners with two exits each. With a budget of two steps that gives `2 + 2 × 2 = 6` paths.

Count a path once when it first leaves. [Cache](/posts/teaching-kids-day-680-the-cache-function-decorator-in-python) by row, column and remaining moves so repeated visits with different budgets stay distinct.

Which condition should we test first? A move that leaves the board on the very last step is a success. Check whether the position is outside before rejecting a state with no moves left.

On a one-cell board, all four first moves leave the grid. A budget of three moves still gives four answers. Each path ends at its first exit, so we must not count imaginary steps outside.
