---
slug: teaching-kids-day-263-find-if-path-exists-in-graph-via-depth-first-search-algorithm
title: "Find if Path Exists in Graph via Depth First Search Algorithm"
description: "A depth-first path search can abandon a branch without losing the rest of the graph."
date: 2021-08-20
updated: 2026-12-28
tags: [Teaching Kids Programming, Graphs, Depth-first search, Reachability, Undirected graphs]
lesson:
  day: 263
  titleZh: "图: 通过深度优先搜索算法查找两个顶点是否存在路径"
  seconds: 968
  youtube: "PsuncvXSDT0"
  bilibili: https://www.bilibili.com/video/BV1xh411i7uH/
  helloacm: https://helloacm.com/teaching-kids-programming-find-if-path-exists-in-graph-via-depth-first-search-algorithm/
  practice: https://leetcode.com/problems/find-if-path-exists-in-graph/
  related: [261, 269, 670]
---

A depth-first path search can abandon a branch without losing the rest of the graph.

For edges A–B, A–C and C–D, a visit to B may find no route forward. Return to A and try C before declaring D unreachable.

Mark each vertex on entry. Otherwise the [undirected edge](/posts/teaching-kids-day-44-introduction-to-graph-data-structure) A–B can send the search backwards and forwards indefinitely.

If all we want is a yes or no, we can return as soon as a branch reaches D. To print the actual route, also remember which vertex first led to each new one.

For an undirected edge, the next vertex lists the previous one as a neighbour. Even a graph with just two vertices can send a [recursive search](/posts/teaching-kids-day-1-recursion-in-five-minutes) back and forth forever unless it remembers the visit.
