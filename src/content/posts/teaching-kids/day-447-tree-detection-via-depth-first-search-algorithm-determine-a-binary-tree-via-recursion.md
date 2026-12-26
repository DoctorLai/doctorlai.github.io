---
slug: teaching-kids-day-447-tree-detection-via-depth-first-search-algorithm-determine-a-binary-tree-via-recursion
title: "Tree Detection via Depth First Search Algorithm (Determine a Binary Tree via Recursion)"
description: "A depth-first tree check must distinguish a return edge from a cycle."
date: 2022-04-14
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Tree detection, Depth-first search, Cycle detection]
lesson:
  day: 447
  titleZh: "递归深度优先搜索的树检测算法(确定二叉树)"
  seconds: 579
  youtube: "1-ypFtfaiqU"
  bilibili: https://www.bilibili.com/video/BV1q3411n76r/
  xigua: https://www.ixigua.com/7086573883981038117
  helloacm: https://helloacm.com/teaching-kids-programming-tree-detection-via-depth-first-search-algorithm-determine-a-binary-tree-via-recursion/
  leetcode: https://leetcode.com/problems/graph-valid-tree/
  related: [446, 448]
---

A depth-first tree check must distinguish a return edge from a cycle.

On the path `A–B–C`, B sees A again through the edge it just followed. Ignore that one parent edge. If C also connects to A, the visit to A from C is a different matter.

Reject a repeated non-parent vertex and require every vertex to be visited. The procedure assumes a simple [undirected graph](/posts/teaching-kids-day-44-introduction-to-graph-data-structure).

Put a tick beside each vertex on first entry and leave it there after the recursive call returns. Removing the tick during [backtracking](/posts/teaching-kids-day-31-backtracking-algorithm-to-solve-n-queen-problem) would make a later visit to a completed branch look like a first visit.

If every recursive call returns safely but some vertices are still unmarked, we have checked only one component. Two separate paths have no cycles, yet no path connects a vertex in one to a vertex in the other.
