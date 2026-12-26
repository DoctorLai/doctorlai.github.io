---
slug: teaching-kids-day-498-recursive-depth-first-search-algorithm-to-evaluate-the-boolean-binary-tree
title: "Recursive Depth First Search Algorithm to Evaluate the Boolean Binary Tree"
description: "A boolean expression can be evaluated by returning one truth value per subtree."
date: 2022-07-14
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Boolean expressions, Binary trees, Depth-first search]
lesson:
  day: 498
  titleZh: "递归深度优先搜索算法评估布尔二叉树的值"
  seconds: 533
  youtube: "BZLoPjQsRn8"
  bilibili: https://www.bilibili.com/video/BV1qB4y1v77u/
  xigua: https://www.ixigua.com/7120899536507273736
  helloacm: https://helloacm.com/teaching-kids-programming-recursive-depth-first-search-algorithm-to-evaluate-the-boolean-binary-tree/
  leetcode: https://leetcode.com/problems/evaluate-boolean-binary-tree/
  related: [287]
---

A boolean expression can be evaluated by returning one truth value per subtree.

Suppose the root is AND, its left child represents `false OR true`, and its right child is true. The left result is true, so the root also returns true.

Leaves supply values and internal nodes supply operations. If the first operand of an OR is already true, do we need the other operand to determine the result?

The analogous shortcut for AND is to stop on the first false operand. When both branches are pure calculations this changes only the [amount of work](/posts/teaching-kids-day-18-introduction-to-algorithmic-complexity), not the answer. Draw a tree where the entire right branch can be skipped.

A node with OR on the left and AND on the right needs only their two results, however large those branches are. A leaf can hand its value straight back because it has no operation left to perform.
