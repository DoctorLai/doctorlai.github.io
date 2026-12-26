---
slug: teaching-kids-day-428-left-right-side-view-of-a-binary-tree-using-dfs-bfs-algorithm
title: "Left/Right Side View of a Binary Tree using DFS/BFS Algorithm"
description: "The two side views of a tree are the ends of its occupied levels."
date: 2022-03-22
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary trees, Side views, Breadth-first search]
lesson:
  day: 428
  titleZh: "使用深度/广度优先搜索算法计算二叉树的左/右视图"
  seconds: 1224
  youtube: "RHvyg9eJbFA"
  bilibili: https://www.bilibili.com/video/BV1yP4y1T7N9/
  xigua: https://www.ixigua.com/7078058356165837326
  helloacm: https://helloacm.com/teaching-kids-programming-left-right-side-view-of-a-binary-tree-using-depth-breadth-first-search-algorithms/
  leetcode: https://leetcode.com/problems/binary-tree-right-side-view/
  related: [92, 205]
---

The two side views of a tree are the ends of its occupied levels.

With root A and children B and C, the first two left-view entries are A and B. If C has the only grandchild D, both side views include D.

A [queue](/posts/teaching-kids-day-5-introduction-to-queue-data-structure-and-examples) can record both ends of each batch. A depth-first walk can instead choose its visiting order and record the first arrival at each depth.

A handy test is to [mirror the whole tree](/posts/teaching-kids-day-62-invert-a-binary-tree-in-5-minutes-google-interview-question) and compute the left view again. The result should be the old right view in the same top-to-bottom order. Reversing the original left-view list would reverse the depths instead.

In a tree with only one child at each step, every level has just one visible node. The left and right views therefore agree even if the chain zigzags from side to side.
