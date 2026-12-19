---
slug: teaching-kids-day-447-tree-detection-via-depth-first-search-algorithm-determine-a-binary-tree-via-recursion
title: "Tree Detection via Depth First Search Algorithm (Determine a Binary Tree via Recursion)"
description: "A depth-first tree check must distinguish a return edge from a cycle."
date: 2022-04-14
tags: [Teaching Kids Programming, Graphs]
lesson:
  day: 447
  titleZh: "递归深度优先搜索的树检测算法(确定二叉树)"
  seconds: 579
  youtube: "1-ypFtfaiqU"
  bilibili: https://www.bilibili.com/video/BV1q3411n76r/
  xigua: https://www.ixigua.com/7086573883981038117
  helloacm: https://helloacm.com/teaching-kids-programming-tree-detection-via-depth-first-search-algorithm-determine-a-binary-tree-via-recursion/
  leetcode: https://leetcode.com/problems/graph-valid-tree/
---

A depth-first tree check must distinguish a return edge from a cycle.

On the path `A–B–C`, B sees A again through the edge it just followed. Ignore that one parent edge. If C also connects to A, the visit to A from C is a different matter.

Reject a repeated non-parent vertex and require every vertex to be visited. The procedure assumes a simple undirected graph.

Put a tick beside each vertex on first entry and leave it there after the recursive call returns. Removing the tick during backtracking would make a later visit to a completed branch look like a first visit.
