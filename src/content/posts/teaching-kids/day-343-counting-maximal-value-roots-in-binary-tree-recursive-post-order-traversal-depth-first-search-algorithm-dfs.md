---
slug: teaching-kids-day-343-counting-maximal-value-roots-in-binary-tree-recursive-post-order-traversal-depth-first-search-algorithm-dfs
title: "Counting Maximal Value Roots in Binary Tree (Recursive Post-Order Traversal - Depth First Search Algorithm - DFS)"
description: "How do we know whether a tree node is at least as large as every descendant?"
date: 2021-11-28
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Postorder traversal, Subtree maximum, Depth-first search]
lesson:
  day: 343
  titleZh: "数二叉树中最大值节点(递归后序遍例-深度优先算法)"
  seconds: 638
  youtube: "oXzisIPQCeE"
  bilibili: https://www.bilibili.com/video/BV113411t7w2/
  xigua: https://www.ixigua.com/7035716362173743652
  helloacm: https://helloacm.com/teaching-kids-programming-counting-maximal-value-roots-in-binary-tree-recursive-post-order-traversal-dfs-algorithm/
  practice: https://leetcode.com/problems/count-good-nodes-in-binary-tree/
  related: [149, 558]
---

How do we know whether a tree node is at least as large as every descendant?

Return the maximum value found in each subtree. A node worth 6 above child subtrees with maxima 4 and 6 qualifies because equality is allowed. A deeper 7 would disqualify it.

Each leaf qualifies automatically. For negative values, do not let an empty branch contribute an artificial zero.

A node equal to the largest value below it still qualifies. With a root 4 and two leaves both worth 4, the correct count is three. A strict comparison at the root would incorrectly return two.

The related good-nodes problem looks in the other direction. For a root 5 with a child 8, the root loses the comparison with its descendant, but it has no larger ancestor and counts as good.
