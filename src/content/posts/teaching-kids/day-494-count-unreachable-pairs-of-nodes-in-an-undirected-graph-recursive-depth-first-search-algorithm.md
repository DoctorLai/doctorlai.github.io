---
slug: teaching-kids-day-494-count-unreachable-pairs-of-nodes-in-an-undirected-graph-recursive-depth-first-search-algorithm
title: "Count Unreachable Pairs of Nodes in an Undirected Graph (Recursive Depth First Search Algorithm)"
description: "Two vertices cannot reach one another exactly when they belong to different components."
date: 2022-06-30
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Connected components, Depth-first search, Pair counting]
lesson:
  day: 494
  titleZh: "计算无向图中不可到达的顶点对(递归深度优先搜索算法)"
  seconds: 1180
  youtube: "zEvI5QulgBY"
  bilibili: https://www.bilibili.com/video/BV1bU4y1S7Ct/
  xigua: https://www.ixigua.com/7115692321349304862
  helloacm: https://helloacm.com/teaching-kids-programming-count-unreachable-pairs-of-nodes-in-an-undirected-graph-recursive-depth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/count-unreachable-pairs-of-nodes-in-an-undirected-graph/
  related: [495, 496]
---

Two vertices cannot reach one another exactly when they belong to different components.

Suppose a [depth-first traversal](/posts/teaching-kids-day-263-find-if-path-exists-in-graph-via-depth-first-search-algorithm) finds component sizes 3, 2 and 1. The first three vertices each miss three others. The next two each miss the remaining singleton. That gives `3 × 3 + 2 × 1 = 11` pairs.

Subtract each completed component from the remaining count before multiplying so every pair is counted once.

Another check starts with [all the pairs](/posts/teaching-kids-day-519-three-algorithms-to-compute-the-combination-number-recursion-dynamic-programming-math) and removes the ones inside each component. This gives the same result without relying on the order in which we discovered the groups.

```python
from math import comb
sizes = [3, 2, 1]
print(comb(sum(sizes), 2) - sum(comb(s, 2) for s in sizes))  # 11
```

An isolated vertex is a component of size one. Adding it to a graph of six vertices creates exactly six new unreachable pairs, regardless of how the original vertices were connected.
