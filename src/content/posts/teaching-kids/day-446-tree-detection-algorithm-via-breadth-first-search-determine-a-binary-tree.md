---
slug: teaching-kids-day-446-tree-detection-algorithm-via-breadth-first-search-determine-a-binary-tree
title: "Tree Detection Algorithm via Breadth First Search (Determine a Binary Tree)"
description: "How do we recognise an undirected tree with breadth-first search?"
date: 2022-04-13
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Tree detection, Breadth-first search, Cycle detection]
lesson:
  day: 446
  titleZh: "广度优先搜索的树检测算法(确定二叉树)"
  seconds: 761
  youtube: "s56Fd9Xc054"
  bilibili: https://www.bilibili.com/video/BV1kA4y197T7/
  xigua: https://www.ixigua.com/7086157013826142756
  helloacm: https://helloacm.com/teaching-kids-programming-tree-detection-algorithm-via-breadth-first-search-determine-a-binary-tree/
  leetcode: https://leetcode.com/problems/graph-valid-tree/
  related: [447, 448]
---

How do we recognise an undirected tree with breadth-first search?

Start from one vertex and queue each neighbour with its parent. Reaching the parent again is expected because [edges go both ways](/posts/teaching-kids-day-44-introduction-to-graph-data-structure). Reaching an already seen vertex through a different edge reveals a cycle.

After [the queue](/posts/teaching-kids-day-5-introduction-to-queue-data-structure-and-examples) empties, compare the visited count with the number of vertices. Two disconnected paths are still not one tree.

There is another check we can make before any traversal. A tree with `n` vertices must have `n - 1` edges. That count alone is insufficient: a triangle and an isolated vertex have three edges on four vertices.

A single vertex with no edges is already a tree. The initial queue entry supplies one visit, no cycle is found and the visited count matches the vertex count.
