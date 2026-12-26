---
slug: teaching-kids-day-149-subtree-with-maximum-value-via-recursive-dfs-algorithm
title: "Subtree with Maximum Value via Recursive DFS Algorithm"
description: "The sum returned to a parent is different from the best subtree sum seen so far."
date: 2021-04-17
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Subtree sums, Depth-first search, Postorder traversal]
lesson:
  day: 149
  titleZh: "递归深度优先计算二叉树最大子树节点之和"
  seconds: 776
  youtube: "cCE_U2Wvb0k"
  bilibili: https://www.bilibili.com/video/BV1Bo4y1f7Pk/
  helloacm: https://helloacm.com/teaching-kids-programming-subtree-with-maximum-value-via-recursive-depth-first-search-algorithm/
  practice: https://leetcode.com/problems/maximum-average-subtree/
  related: [274, 343]
---

The sum returned to a parent is different from the best subtree sum seen so far.

For root -8 with children 5 and 2, the whole subtree totals -1. The subtree rooted at 5 is better, but the parent calculation still needs both child sums.

[Visit children first](/posts/teaching-kids-day-29-binary-tree-traversal-algorithms), compute the complete sum and update a separate maximum. Initialise it so an all-negative tree cannot accidentally choose an empty subtree.

A subtree must include every descendant of its root. If a child contributes a negative sum, we cannot simply drop that child to improve the parent's score. That would solve a different problem.

For the average version, take a root of 1 with children 8 and 3. The whole tree has the largest sum, 12, but the leaf worth 8 has the largest average. Return a count as well as a sum.
