---
slug: teaching-kids-day-536-minimum-genetic-mutation-via-recursive-depth-first-search-algorithm
title: "Minimum Genetic Mutation via Recursive Depth First Search Algorithm"
description: "A depth-first search can find a chain of allowed word changes, but the first chain need not be shortest."
date: 2022-11-07
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Word transformations, Depth-first search, Shortest paths]
lesson:
  day: 536
  titleZh: "递归深度优先搜索算法实现最小遗传突变"
  seconds: 903
  youtube: "WC_X5Ku_8J8"
  bilibili: https://www.bilibili.com/video/BV1Nt4y1N7Jr/
  xigua: https://www.ixigua.com/7165216876493013519
  helloacm: https://helloacm.com/teaching-kids-programming-minimum-genetic-mutation-via-depth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/minimum-genetic-mutation/
  related: [535, 537, 352]
---

A depth-first search can find a chain of allowed word changes, but the first chain need not be shortest.

From `cat` to `cot` a direct change costs one. A different branch can go through `bat` and `bot` before reaching `cot`, costing three.

Track the words on the current path, [undo each mark on return](/posts/teaching-kids-day-31-backtracking-algorithm-to-solve-n-queen-problem) and keep the smallest completed distance. Stop exploring paths already as long as the best.

The mark for a word belongs to the current route in this version. Erase it when returning from the branch, otherwise exploring a long route first could prevent a later, shorter route from passing through the same word.

Once we have found a route of length four, a branch that has already taken four steps without reaching the target cannot improve it. Cutting that branch still leaves shorter alternatives available.
