---
slug: teaching-kids-day-352-find-gene-mutation-groups-via-depth-first-search-algorithm
title: "Find Gene Mutation Groups via Depth First Search Algorithm"
description: "A chain of one-letter changes can connect two strings that differ in several places."
date: 2021-12-06
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Connected components, Depth-first search, Word transformations]
lesson:
  day: 352
  titleZh: "找出不同的基因组数(递归深度优先搜索DFS-图论算法)"
  seconds: 1270
  youtube: "tXgI_Ct_0tE"
  bilibili: https://www.bilibili.com/video/BV1wM4y1A7hc/
  xigua: https://www.ixigua.com/7038707150490698248
  helloacm: https://helloacm.com/teaching-kids-programming-find-gene-mutation-groups-via-depth-first-search-algorithm/
  practice: https://leetcode.com/problems/minimum-genetic-mutation/
  related: [353, 354, 536]
---

A chain of one-letter changes can connect two strings that differ in several places.

For the toy words `cat`, `cot` and `cog`, put an edge between words that [differ at exactly one position](/posts/teaching-kids-day-169-using-hash-set-to-find-out-almost-same-strings). A depth-first walk from `cat` also reaches `cog` through `cot`.

Count a group only when starting from a word that has not already been reached. Direct comparison with the first word alone would miss the chain.

Compare the letters at corresponding positions instead of counting which letters each word contains. `cat` and `act` [contain the same letters](/posts/teaching-kids-day-12-how-to-check-if-two-strings-anagrams) but differ in two positions, so there is no direct edge between them.

In the word graph, `cat` can reach `cog` in two moves through `cot`. Removing `cot` breaks that connection if those are the only three words. The allowed intermediate words matter as much as the endpoints.
