---
slug: teaching-kids-day-560-iterative-algorithm-to-check-if-a-binary-tree-is-symmetric
title: "Iterative Algorithm to Check if a Binary Tree is Symmetric"
description: "A queue can remember which two positions should mirror each other."
date: 2023-01-26
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary trees, Mirror symmetry, Queues]
lesson:
  day: 560
  titleZh: "检查二叉树是否对称的迭代算法"
  seconds: 826
  youtube: "XROBO5plS48"
  bilibili: https://www.bilibili.com/video/BV1oT411o7P8/
  xigua: https://www.ixigua.com/7194545416057127485
  helloacm: https://helloacm.com/teaching-kids-programming-iterative-algorithm-to-check-if-a-binary-tree-is-symmetric/
  leetcode: https://leetcode.com/problems/symmetric-tree/
  related: [63, 64, 217]
---

A queue can remember which two positions should mirror each other.

Start with the left and right children of the root. For matching nodes, enqueue their outside children as a pair and their inside children as another. An empty position must be matched by an empty position.

Try a tree with equal values everywhere but one missing branch. The paired positions, rather than the values, reveal the asymmetry.

When the [queue](/posts/teaching-kids-day-5-introduction-to-queue-data-structure-and-examples) contains two empty positions, skip that pair and continue. Returning success immediately would overlook other pairs still waiting, including a possible mismatch on the far side of the level.

Start by pairing the root's left child with its right child. When a pair matches, enqueue the two outside grandchildren together and the two inside grandchildren together. Their parents need no further work.
