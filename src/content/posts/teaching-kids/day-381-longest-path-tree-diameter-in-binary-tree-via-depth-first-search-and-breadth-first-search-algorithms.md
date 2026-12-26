---
slug: teaching-kids-day-381-longest-path-tree-diameter-in-binary-tree-via-depth-first-search-and-breadth-first-search-algorithms
title: "Longest Path (Tree Diameter) in Binary Tree via Depth First Search and Breadth First Search Algorithms"
description: "Why run two traversals to measure the diameter of a tree?"
date: 2022-01-10
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Tree diameter, Breadth-first search, Depth-first search]
lesson:
  day: 381
  titleZh: "二叉树中最长路径(直径算法+DFS+BFS) 深度优先搜索+广度优先搜索"
  seconds: 1642
  youtube: "AX-kjhggilE"
  bilibili: https://www.bilibili.com/video/BV123411e7rZ/
  xigua: https://www.ixigua.com/7051708787740115487
  helloacm: https://helloacm.com/teaching-kids-programming-longest-path-in-binary-tree-via-diameter-algorithm-dfs-bfs/
  leetcode: https://leetcode.com/problems/diameter-of-binary-tree/description/
  related: [379, 378]
---

Why run two traversals to measure the diameter of a tree?

On the chain `A–B–C–D`, starting at B gives a maximum distance of two. Start again at the furthest endpoint D and the distance to A is three, the true diameter.

Add [parent edges](/posts/teaching-kids-day-329-converting-binary-trees-to-undirectional-graphs-via-dfs-and-bfs-algorithms) before searching from a leaf. In a tree either breadth-first or [depth-first traversal](/posts/teaching-kids-day-263-find-if-path-exists-in-graph-via-depth-first-search-algorithm) can measure distances because every pair has just one simple path.

The first traversal may have several equally distant choices. In a star, every leaf is a possible first endpoint. Starting the second walk at any one of them gives distance two to another leaf.

Save the parent of each vertex on the second walk. Starting at the furthest vertex and following the parent links recovers an actual diameter, so we can check its length by counting edges on the drawing.
