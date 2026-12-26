---
slug: teaching-kids-day-64-revisit-the-symmetric-binary-tree-by-using-clone-and-invert
title: "Revisit the Symmetric Binary Tree by Using Clone and Invert"
description: "What would happen if we compared a tree with its reflection?"
date: 2021-01-22
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Tree cloning, Tree inversion, Mirror symmetry]
lesson:
  day: 64
  titleZh: "二叉树的复制反转相等对称算法"
  seconds: 1086
  youtube: "B2_ZDSsMiPQ"
  bilibili: https://www.bilibili.com/video/BV1wA411u7ri/
  helloacm: https://helloacm.com/teaching-kids-programming-revisit-the-symmetric-binary-tree-by-using-clone-and-invert-algorithm/
  leetcode: https://leetcode.com/problems/symmetric-tree/
  related: [62, 63, 560]
---

What would happen if we compared a tree with its reflection?

Clone the tree, invert the clone, then [compare corresponding nodes](/posts/teaching-kids-day-216-recursive-dfs-algorithm-to-check-if-two-binary-trees-are-same) of the original and the copy. Matching values alone are not enough: every missing child must match too.

Try using two references to the original instead of making a clone. Inverting through one reference also changes the other, so even a lopsided tree would pass.

A [shallow copy](/posts/teaching-kids-day-22-list-in-python) of the root does not solve the sharing problem if its children are mutable. Change a grandchild in the copy and inspect the original before trusting the mirror test.

The copy gives us a picture we can inspect, at the cost of one new node per original node. To answer only yes or no, we can compare opposite branches directly and stop at the first mismatch.
