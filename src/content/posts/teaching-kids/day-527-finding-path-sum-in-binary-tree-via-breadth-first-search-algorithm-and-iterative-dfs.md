---
slug: teaching-kids-day-527-finding-path-sum-in-binary-tree-via-breadth-first-search-algorithm-and-iterative-dfs
title: "Finding Path Sum in Binary Tree via Breadth First Search Algorithm (and Iterative DFS)"
description: "An iterative path search needs to carry the sum along with each pending node."
date: 2022-10-09
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary trees, Path sums, Breadth-first search]
lesson:
  day: 527
  titleZh: "广度优先搜索算法(和迭代式深度优先搜索)查找二叉树路径之和"
  seconds: 870
  youtube: "8RVb2vO3zo4"
  bilibili: https://www.bilibili.com/video/BV13G4y1n7yK/
  xigua: https://www.ixigua.com/7153732240856318476
  helloacm: https://helloacm.com/teaching-kids-programming-finding-path-sum-in-binary-tree-via-breadth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/path-sum/
  related: [526, 120]
---

An iterative path search needs to carry the sum along with each pending node.

Start a queue with `(root, root.value)`. A parent path worth 6 gives its children worth 2 and 5 new totals of 8 and 11. Check the target only at leaves.

[Replacing the queue with a stack](/posts/teaching-kids-day-575-converting-breadth-first-search-algorithm-to-iterative-preorder-order-depth-first-search-for-a-binary-tree) changes the order in which branches are explored. It should not change whether a matching path exists.

A node with one child is an easy place to make a mistake. The empty position on the other side does not create a shorter path to a leaf. Keep exploring until both child links are empty.

Two nodes can have the same value but different [running totals](/posts/teaching-kids-day-155-implement-the-accumulate-function-in-python). For two leaves labelled 5 reached through prefixes of 3 and 7, the queue must distinguish paths worth 8 and 12.
