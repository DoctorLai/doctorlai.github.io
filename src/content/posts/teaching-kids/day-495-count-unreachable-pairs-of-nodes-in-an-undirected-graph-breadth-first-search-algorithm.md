---
slug: teaching-kids-day-495-count-unreachable-pairs-of-nodes-in-an-undirected-graph-breadth-first-search-algorithm
title: "Count Unreachable Pairs of Nodes in an Undirected Graph (Breadth First Search Algorithm)"
description: "A queue can count unreachable pairs while it measures each connected component."
date: 2022-07-03
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Connected components, Breadth-first search, Pair counting]
lesson:
  day: 495
  titleZh: "计算无向图中不可到达的顶点对(广度优先搜索算法)"
  seconds: 1478
  youtube: "WpPvG0ASktY"
  bilibili: https://www.bilibili.com/video/BV19Y4y1n7Na/
  xigua: https://www.ixigua.com/7116821366308864520
  helloacm: https://helloacm.com/teaching-kids-programming-count-unreachable-pairs-of-nodes-in-an-undirected-graph-breadth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/count-unreachable-pairs-of-nodes-in-an-undirected-graph/
  related: [494, 496]
---

A queue can count unreachable pairs while it measures each connected component.

If four vertices have already been processed, a new component of three contributes twelve pairs. Every one of its vertices is disconnected from those four earlier ones.

[Mark on enqueue](/posts/teaching-kids-day-261-find-if-path-exists-in-graph-by-breadth-first-search-algorithm) and count on removal. A vertex with no neighbours still forms a component of size one and can contribute many unreachable pairs.

When all vertices lie in one component, the earlier count is zero for its only contribution. When every vertex is isolated, the contributions become [`0 + 1 + 2 + …`](/posts/teaching-kids-day-17-math-induction-tool-sum-of-integers-and-sum-of-squares). These extremes are good tests of the counting rule.

Suppose the queue finds groups of two, three and four. The last group contributes `4 × 5 = 20` new pairs. Counting its four vertices against each other would be a mistake because they are connected.
