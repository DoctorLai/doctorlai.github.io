---
slug: teaching-kids-day-467-find-combination-sum-via-breadth-first-search-algorithm
title: "Find Combination Sum via Breadth First Search Algorithm"
description: "A queue can organise sum combinations by how many digits have been chosen."
date: 2022-05-12
updated: 2026-12-28
tags: [Teaching Kids Programming, Stacks and queues, Combination Sum, Breadth-first search, Distinct digits]
lesson:
  day: 467
  titleZh: "求组合数列表的广度优先搜索算法"
  seconds: 591
  youtube: "_8njdPnPTLA"
  bilibili: https://www.bilibili.com/video/BV145411975E/
  xigua: https://www.ixigua.com/7097130044522398216
  helloacm: https://helloacm.com/teaching-kids-programming-find-combination-sum-via-breadth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/combination-sum-iii/
  related: [466, 483, 151]
---

A queue can organise sum combinations by how many digits have been chosen.

Start with an empty path, target 9 and three slots. Extend each path with a larger unused digit. At the third layer, `[1, 2, 6]`, `[1, 3, 5]` and `[2, 3, 4]` all finish at zero.

[Discard a branch](/posts/teaching-kids-day-118-recursive-backtracking-algorithm-to-compute-the-combinations) when the remaining positive digits cannot possibly fit its remaining sum.

Suppose the current prefix ends in 5 and two slots remain. The smallest legal continuation is 6 and 7. If the remaining target is below 13, skip the whole branch before adding any children to the [queue](/posts/teaching-kids-day-5-introduction-to-queue-data-structure-and-examples).

A target reached too early is a dead end. If the queue holds `[2, 7]` for target 9 and we still need one digit, every legal next digit is positive and would overshoot.
