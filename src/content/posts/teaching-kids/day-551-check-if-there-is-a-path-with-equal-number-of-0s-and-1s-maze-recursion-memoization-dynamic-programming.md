---
slug: teaching-kids-day-551-check-if-there-is-a-path-with-equal-number-of-0s-and-1s-maze-recursion-memoization-dynamic-programming
title: "Check if There is a Path With Equal Number of 0's And 1's (Maze, Recursion, Memoization, Dynamic Programming)"
description: "An equal number of zeroes and ones requires a path with an even number of cells."
date: 2022-12-31
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Grid paths, Recursion, Memoization]
lesson:
  day: 551
  titleZh: "检查是否存在一条0和1数目相等的路径(迷宫、递归、记忆化、动态规划算法)"
  seconds: 1086
  youtube: "CeZ52zCWNVI"
  bilibili: https://www.bilibili.com/video/BV1GR4y1S7UE/
  xigua: https://www.ixigua.com/7184014330902512188
  helloacm: https://helloacm.com/teaching-kids-programming-check-if-there-is-a-path-with-equal-number-of-0s-and-1s-maze-recursion-dynamic-programming/
  leetcode: https://leetcode.com/problems/check-if-there-is-a-path-with-equal-number-of-0s-and-1s/
  related: [552, 661]
---

An equal number of zeroes and ones requires a path with an even number of cells.

A [path moving right and down](/posts/teaching-kids-day-99-count-number-of-ways-to-walk-in-a-grid-by-dynamic-programming-unique-paths) through an `m` by `n` grid visits `m + n - 1` cells. Reject an odd length immediately. Then score each zero as -1 and each one as +1.

Cache by row, column and running balance. Reaching the same square with another balance can change whether the destination is feasible.

A two-by-two grid always gives three visited cells, so no path can contain equal counts. With a two-by-three grid there are four cells on each path. Now the values, rather than just the shape, determine the answer.

If two paths arrive at a cell with the same balance, everything we can do from there is identical. [Caching that shared question](/posts/teaching-kids-day-680-the-cache-function-decorator-in-python) saves exploring the same lower-right rectangle once for each route into it.
