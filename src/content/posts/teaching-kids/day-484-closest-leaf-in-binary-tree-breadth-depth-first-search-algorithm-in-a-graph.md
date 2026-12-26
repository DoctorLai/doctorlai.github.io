---
slug: teaching-kids-day-484-closest-leaf-in-binary-tree-breadth-depth-first-search-algorithm-in-a-graph
title: "Closest Leaf in Binary Tree (Breadth/Depth First Search Algorithm in a Graph)"
description: "The closest leaf to a node need not be below that node."
date: 2022-06-09
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Binary trees, Breadth-first search, Closest leaf]
lesson:
  day: 484
  titleZh: "二叉树中的最近叶子节点(图的广度/深度优先搜索算法)"
  seconds: 1138
  youtube: "SKB6qCkbJ4A"
  bilibili: https://www.bilibili.com/video/BV1zB4y1Q7km/
  xigua: https://www.ixigua.com/7108005376695632421
  helloacm: https://helloacm.com/teaching-kids-programming-closest-leaf-in-a-binary-tree-breadth-depth-first-search-in-graph/
  leetcode: https://leetcode.com/problems/closest-leaf-in-a-binary-tree/
  related: [329, 378, 309]
---

The closest leaf to a node need not be below that node.

Give a target a long chain of descendants and a [sibling](/posts/teaching-kids-day-122-sibling-node-in-a-binary-search-tree) that is a leaf. Walking up to the parent and down to the sibling costs only two edges.

Record parent links, then search outwards from the target in [breadth-first order](/posts/teaching-kids-day-261-find-if-path-exists-in-graph-by-breadth-first-search-algorithm). Identify leaves by their original children, not by the number of neighbours in the new graph.

One exception to watch for is a root with exactly one child. It has only one neighbour in the undirected picture, but it is not a leaf of the original tree. A single-node tree, on the other hand, has a leaf at distance zero.

A target that is already a leaf has distance zero. Check the current node before queuing its neighbours. Otherwise the search can walk away from the very answer it should return.
