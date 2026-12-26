---
slug: teaching-kids-day-353-find-gene-mutation-groups-via-recursive-depth-first-search-algorithm
title: "Find Gene Mutation Groups via Recursive Depth First Search Algorithm"
description: "How can a recursive search mark every member of a group of similar strings?"
date: 2021-12-07
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Connected components, Depth-first search, Recursion]
lesson:
  day: 353
  titleZh: "找出不同的基因组数(广度优先搜索BFS-图论算法)"
  seconds: 855
  youtube: "RYCpAV-Cbpk"
  bilibili: https://www.bilibili.com/video/BV1W34y1X7Sp/
  xigua: https://www.ixigua.com/7039090435372876301
  helloacm: https://helloacm.com/teaching-kids-programming-find-gene-mutation-groups-via-breadth-first-search-algorithm/
  practice: https://leetcode.com/problems/minimum-genetic-mutation/
  related: [352, 354, 536]
---

How can a recursive search mark every member of a group of similar strings?

With `pin`, `pan`, `fan` and `fog`, a call on `pin` finds `pan`, which finds `fan`. Mark before recursing so the two-way relation cannot bounce back and forth.

After that call returns, `fog` is still unmarked and starts another component. Draw the calls separately from the graph edges.

Returning from a [recursive call](/posts/teaching-kids-day-1-recursion-in-five-minutes) does not erase a word's group membership. Unlike a search that needs [every possible path](/posts/teaching-kids-day-267-all-paths-from-src-to-target-in-a-dag-via-dfs), this traversal should keep its marks when it returns to an earlier word.

A word with no neighbours still starts a group. Mark it before the recursive loop. The loop then makes zero calls, and the outer scan moves on without overlooking that singleton.
