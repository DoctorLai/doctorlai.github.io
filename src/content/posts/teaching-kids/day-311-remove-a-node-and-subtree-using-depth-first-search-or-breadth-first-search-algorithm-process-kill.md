---
slug: teaching-kids-day-311-remove-a-node-and-subtree-using-depth-first-search-or-breadth-first-search-algorithm-process-kill
title: "Remove a Node and Subtree using Depth First Search or Breadth First Search Algorithm (Process Kill)"
description: "How do we find everything below a process in a parent-child hierarchy?"
date: 2021-10-21
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Subtree removal, Depth-first search, Breadth-first search]
lesson:
  day: 311
  titleZh: "深度优先和广度优先移除子树节点算法"
  seconds: 1457
  youtube: "e7tBJEEckdc"
  bilibili: https://www.bilibili.com/video/BV1BL4y1B767/
  xigua: https://www.ixigua.com/7021670232498373128
  helloacm: https://helloacm.com/teaching-kids-programming-remove-a-node-and-subtree-using-depth-first-search-or-breadth-first-search-algorithm/
  practice: https://leetcode.com/problems/kill-process/
  related: [334, 152, 407]
---

How do we find everything below a process in a parent-child hierarchy?

Imagine folders with parent links `A → B`, `A → C` and `B → D`. To list the branch rooted at B, build a parent-to-children map and start the traversal at B. Only B and D belong to the result.

[A stack and a queue](/posts/teaching-kids-day-575-converting-breadth-first-search-algorithm-to-iterative-preorder-order-depth-first-search-for-a-binary-tree) can visit those descendants in different orders while returning the same set.

An empty child list should not cause the starting item to disappear from the answer. For the branch rooted at D, there is one item to report even though there are no further edges to follow.

Indexing children by parent changes the [amount of work](/posts/teaching-kids-day-18-introduction-to-algorithmic-complexity). In a chain of ten processes, repeatedly scanning all ten rows to find the next child takes far more lookups than following nine stored links.
