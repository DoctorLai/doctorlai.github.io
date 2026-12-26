---
slug: teaching-kids-day-535-minimum-genetic-mutation-via-breadth-first-search-algorithm
title: "Minimum Genetic Mutation via Breadth First Search Algorithm"
description: "Changing one letter at a time gives an unweighted shortest-path puzzle."
date: 2022-11-06
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Word transformations, Breadth-first search, Shortest paths]
lesson:
  day: 535
  titleZh: "通过广度优先搜索算法实现最小遗传突变"
  seconds: 1178
  youtube: "luCDdMqGJNA"
  bilibili: https://www.bilibili.com/video/BV1me4y1175G/
  xigua: https://www.ixigua.com/7164492969389916679
  helloacm: https://helloacm.com/teaching-kids-programming-minimum-genetic-mutation-via-breadth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/minimum-genetic-mutation/
  related: [536, 537, 352]
---

Changing one letter at a time gives an unweighted shortest-path puzzle.

Use toy words `cat`, `cot`, `cog` and `dog`. With only these spellings allowed, one-letter changes take us from `cat` to `dog` in three moves. Each [queue layer](/posts/teaching-kids-day-261-find-if-path-exists-in-graph-by-breadth-first-search-algorithm) adds one change.

Remember which words have already entered the queue. A missing link may make a destination unreachable even if the endpoints differ in only a few places.

A word differing in two positions needs at least two moves. That lower bound does not guarantee that an intermediate word is allowed. Removing `cot` from the example breaks the only first step out of `cat`.

Write the previous word beside each new word as it joins the queue. Reading those notes backwards from `dog` recovers a route. Checking that neighbours [differ in exactly one position](/posts/teaching-kids-day-169-using-hash-set-to-find-out-almost-same-strings) verifies each step.
