---
slug: teaching-kids-day-452-longest-increasing-path-in-a-matrix-via-top-down-dynamic-programming-algorithm
title: "Longest Increasing Path in a Matrix via Top Down Dynamic Programming Algorithm"
description: "Strictly increasing moves give a matrix a useful hidden graph structure."
date: 2022-04-20
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Matrices, Longest increasing path, Memoization]
lesson:
  day: 452
  titleZh: "基于自顶向下动态规划算法的矩阵中的最长递增路径"
  seconds: 602
  youtube: "QIXsXZkLgpc"
  bilibili: https://www.bilibili.com/video/BV12L4y1G7xs/
  xigua: https://www.ixigua.com/7088795396247552526
  helloacm: https://helloacm.com/teaching-kids-programming-longest-increasing-path-in-a-matrix-via-top-down-dynamic-programming-algorithm/
  leetcode: https://leetcode.com/problems/longest-increasing-path-in-a-matrix/
  related: [108, 661]
---

Strictly increasing moves give a matrix a useful hidden graph structure.

From a cell, try each larger horizontal or vertical neighbour. A route [cannot return to an earlier cell](/posts/teaching-kids-day-267-all-paths-from-src-to-target-in-a-dag-via-dfs) because its value would have to be both larger and smaller. Cache the longest path beginning at each position.

For rows `[1, 2]` and `[4, 3]`, the path 1, 2, 3, 4 visits every cell.

Starting at the same cell always gives the same set of possible next moves, regardless of the route used to reach it. This is why the cell coordinates alone make a [sufficient cache key](/posts/teaching-kids-day-680-the-cache-function-decorator-in-python) for the longest remaining path.

A grid filled with the same value has a longest increasing path of length one. Allowing a move to an equal neighbour would let two adjacent cells point back to each other and break the recursion.
