---
slug: teaching-kids-day-379-longest-path-tree-diameter-in-binary-tree-via-recursive-depth-first-search-algorithm
title: "Longest Path (Tree Diameter) in Binary Tree via Recursive Depth First Search Algorithm"
description: "A tree's longest path might lie entirely inside one of its branches."
date: 2022-01-08
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Tree diameter, Binary trees, Depth-first search]
lesson:
  day: 379
  titleZh: "二叉树中的最长路径(树的直径)递归深度优先搜索算法(DFS)"
  seconds: 477
  youtube: "esIOVm20eHY"
  bilibili: https://www.bilibili.com/video/BV1ou411U7RP/
  xigua: https://www.ixigua.com/7050831390140531236
  helloacm: https://helloacm.com/teaching-kids-programming-longest-path-in-binary-tree-via-recursive-depth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/diameter-of-binary-tree/description/
  related: [381, 377]
---

A tree's longest path might lie entirely inside one of its branches.

Return the [height in nodes](/posts/teaching-kids-day-86-recursive-algorithm-to-compute-the-maximum-depth-of-binary-tree) of each subtree. If a node's left and right heights are 3 and 2, the route through it has five edges. Compare that candidate against a [running maximum](/posts/teaching-kids-day-155-implement-the-accumulate-function-in-python) at every node.

Return just one plus the larger height to the parent. Returning the sum would let a path fork.

A single-node tree has height one when measured in nodes, but its diameter is zero when measured in edges. A chain with five nodes gives another quick check: the height is five and the diameter four.

Put a child under the root and give that child two chains, each three edges long. The longest route through the root has four edges, while joining the two chain ends below it gives six.
