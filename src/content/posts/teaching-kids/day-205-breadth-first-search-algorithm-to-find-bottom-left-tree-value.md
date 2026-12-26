---
slug: teaching-kids-day-205-breadth-first-search-algorithm-to-find-bottom-left-tree-value
title: "Breadth First Search Algorithm to Find Bottom Left Tree Value"
description: "The bottom-left value is the first value on the deepest occupied level."
date: 2021-06-12
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary trees, Breadth-first search, Bottom-left node]
lesson:
  day: 205
  titleZh: "广度优先算法求二叉树左下角值"
  seconds: 497
  youtube: "7A8z-ZxDFS0"
  bilibili: https://www.bilibili.com/video/BV1fU4y1V7L1/
  helloacm: https://helloacm.com/teaching-kids-programming-breadth-first-search-algorithm-to-find-bottom-left-tree-value/
  leetcode: https://leetcode.com/problems/find-bottom-left-tree-value/
  related: [206, 92, 468]
---

The bottom-left value is the first value on the deepest occupied level.

In a left-to-right [breadth-first traversal](/posts/teaching-kids-day-261-find-if-path-exists-in-graph-by-breadth-first-search-algorithm), save the first node of each new [queue](/posts/teaching-kids-day-5-introduction-to-queue-data-structure-and-examples) batch. If a higher level begins with 2 but the next contains just a 7 far to the right, the answer becomes 7.

An alternative is to queue right children first and keep the very last node visited.

Why does the right-first queue trick work? The last batch still belongs to the deepest level, but its final removal now comes from the leftmost occupied position. It works even when some branches end much earlier than others.

The leftmost node on the last level can belong to the right subtree. Draw a root with a left leaf and a right child that has one child. Following left links from the root stops a level too early.
