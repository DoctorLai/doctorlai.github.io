---
slug: teaching-kids-day-337-maximum-depth-of-n-ary-tree-via-recursive-depth-first-search-dfs-recursion-or-breadth-first-search-bfs-algorithms
title: "Maximum Depth of N-ary Tree via Recursive Depth First Search (DFS, Recursion) or Breadth First Search (BFS) Algorithms"
description: "A tree with many children uses the same depth rule as a binary tree."
date: 2021-11-21
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, N-ary trees, Tree height, Depth-first search]
lesson:
  day: 337
  titleZh: "求多叉树的最大深度(递归式深度优先和广度优先算法)"
  seconds: 1135
  youtube: "RXGMGU9iyuI"
  bilibili: https://www.bilibili.com/video/BV16Q4y1v7zq/
  xigua: https://www.ixigua.com/7033068746113548807
  helloacm: https://helloacm.com/teaching-kids-programming-maximum-depth-of-n-ary-tree-via-depth-first-search-or-breadth-first-search-algorithms/
  leetcode: https://leetcode.com/problems/maximum-depth-of-n-ary-tree/
  related: [86, 87, 152]
---

A tree with many children uses the same depth rule as a binary tree.

A leaf has depth one. For a node with child depths 2, 1 and 4, the answer is one plus their maximum, or 5. A [recursive walk](/posts/teaching-kids-day-1-recursion-in-five-minutes) computes each child result before combining them.

A [queue](/posts/teaching-kids-day-5-introduction-to-queue-data-structure-and-examples) can instead count complete layers. Check that a missing root gives zero and a present root with no children gives one.

A wide root with a hundred leaf children has depth two. A chain containing the same 101 nodes has depth 101. Draw the queue after the first step of each traversal to see the difference in memory use.

The depth of a leaf is one when we count nodes. In a loop over its children, start the best child depth at zero. That also avoids asking for the maximum of an empty list.
