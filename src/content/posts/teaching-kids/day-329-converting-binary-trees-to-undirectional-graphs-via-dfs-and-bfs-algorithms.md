---
slug: teaching-kids-day-329-converting-binary-trees-to-undirectional-graphs-via-dfs-and-bfs-algorithms
title: "Converting (Binary) Trees to Undirectional Graphs via DFS and BFS Algorithms"
description: "A parent link can turn a one-way tree walk into a distance search."
date: 2021-11-11
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Binary trees, Undirected graphs, Adjacency lists]
lesson:
  day: 329
  titleZh: "把二叉树变成无向图(深度优先和广度优先算法)"
  seconds: 1705
  youtube: "UOm87gMA_0k"
  bilibili: https://www.bilibili.com/video/BV16r4y1r7ez/
  xigua: https://www.ixigua.com/7029581743443149343
  helloacm: https://helloacm.com/teaching-kids-programming-converting-binary-trees-to-undirectional-graphs-via-dfs-and-bfs-algorithms/
  practice: https://leetcode.com/problems/all-nodes-distance-k-in-binary-tree/
  related: [44, 484, 378]
---

A parent link can turn a one-way tree walk into a distance search.

If A has children B and C, adding edges both ways lets a walk from B reach C through A. Visit each child once to build these neighbour lists.

The new representation permits walking straight back to the previous node. Track visited nodes or carry the parent when exploring the undirected tree.

[A tree with seven vertices](/posts/teaching-kids-day-446-tree-detection-algorithm-via-breadth-first-search-determine-a-binary-tree) has six edges. After we give each edge a reverse direction, there should be twelve entries across the neighbour lists. A different count is a good reason to check the conversion.

For the distance exercise, start a queue at the chosen node after adding the parent links. Stop after [exactly `k` batches](/posts/teaching-kids-day-87-bfs-algorithm-to-compute-the-maximum-depth-of-the-binary-tree). The remaining queue contains the nodes at distance `k`, including the start when `k` is zero.
