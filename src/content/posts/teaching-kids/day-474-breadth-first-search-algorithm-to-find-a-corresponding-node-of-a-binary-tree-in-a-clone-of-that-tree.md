---
slug: teaching-kids-day-474-breadth-first-search-algorithm-to-find-a-corresponding-node-of-a-binary-tree-in-a-clone-of-that-tree
title: "Breadth First Search Algorithm to Find a Corresponding Node of a Binary Tree in a Clone of That Tree"
description: "A breadth-first search for a clone can be particularly short when the target is near the root."
date: 2022-05-20
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Tree cloning, Breadth-first search, Queues]
lesson:
  day: 474
  titleZh: "广度优先搜索算法在二叉树的克隆树中找到对应节点"
  seconds: 648
  youtube: "aDyfJQe4Rq4"
  bilibili: https://www.bilibili.com/video/BV1aY411F7Rj/
  xigua: https://www.ixigua.com/7100136116644217351
  helloacm: https://helloacm.com/teaching-kids-programming-breadth-first-search-algorithm-to-find-a-corresponding-node-of-a-binary-tree-in-a-clone-of-that-tree/
  leetcode: https://leetcode.com/problems/find-a-corresponding-node-of-a-binary-tree-in-a-clone-of-that-tree/
  related: [473, 472]
---

A breadth-first search for a clone can be particularly short when the target is near the root.

Queue the two roots as a pair. For every pair removed, enqueue matching left children together and matching right children together. The first component identifies the target and the second supplies its copy.

Compare memory use with a stack on a tree whose last level is very wide.

Imagine the target is the root's right child and the left branch is a hundred levels deep. A breadth-first walk reaches the target in the first three visits. A left-first depth-first walk may inspect the entire left branch first.

The price of visiting a whole level first is queue space. A [perfect tree](/posts/teaching-kids-day-7-trees-binary-trees-perfect-binary-trees-and-bfs) with four levels has eight candidates on its last level. A [depth-first search](/posts/teaching-kids-day-263-find-if-path-exists-in-graph-via-depth-first-search-algorithm) can reach a leaf while most of those candidates are still unexplored.
