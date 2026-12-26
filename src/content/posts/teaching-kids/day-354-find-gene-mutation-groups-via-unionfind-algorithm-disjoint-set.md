---
slug: teaching-kids-day-354-find-gene-mutation-groups-via-unionfind-algorithm-disjoint-set
title: "Find Gene Mutation Groups via UnionFind Algorithm (Disjoint Set)"
description: "A disjoint set can build groups without saving a full graph."
date: 2021-12-08
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Connected components, Union-find, Word transformations]
lesson:
  day: 354
  titleZh: "找出不同的基因组数(并查集+UnionFind-图论算法)"
  seconds: 1747
  youtube: "Q5nvmR4LpNI"
  bilibili: https://www.bilibili.com/video/BV1zS4y1D7iJ/
  xigua: https://www.ixigua.com/7039652391683097124
  helloacm: https://helloacm.com/teaching-kids-programming-find-gene-mutation-groups-via-unionfind-algorithm-disjoint-set/
  practice: https://leetcode.com/problems/minimum-genetic-mutation/
  related: [352, 353, 269]
---

A disjoint set can build groups without saving a full graph.

Begin with separate labels for `cat`, `cot`, `cog` and `sun`. Join the first two after one differing position is found. Joining `cot` to `cog` merges the third word into the same component.

Count distinct representatives after testing the pairs. A second link inside an existing component must not decrease the count again.

For four toy words we begin with four groups. Two successful joins leave two groups. A third comparison between words already linked through a chain should leave the count unchanged.

A shared representative tells us whether a route exists between two words. It cannot tell us the [fewest changes needed](/posts/teaching-kids-day-535-minimum-genetic-mutation-via-breadth-first-search-algorithm). To count those steps, keep the original neighbour links and [visit them in layers](/posts/teaching-kids-day-261-find-if-path-exists-in-graph-by-breadth-first-search-algorithm).
