---
slug: teaching-kids-day-377-longest-even-value-path-in-binary-tree-using-recursive-depth-first-search-algorithm
title: "Longest Even Value Path in Binary Tree using Recursive Depth First Search Algorithm"
description: "The longest all-even path can bend at a node without reaching the root."
date: 2022-01-05
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary trees, Longest path, Depth-first search]
lesson:
  day: 377
  titleZh: "递归深度优先搜索算法在二叉树中的最长偶数值路径"
  seconds: 1058
  youtube: "0lp2ocZ8WKg"
  bilibili: https://www.bilibili.com/video/BV1aF411q7N7/
  xigua: https://www.ixigua.com/7049851929475842591
  helloacm: https://helloacm.com/teaching-kids-programming-longest-even-value-path-in-binary-tree-using-recursive-depth-first-search-algorithm/
  practice: https://leetcode.com/problems/longest-univalue-path/
  related: [378, 379, 526]
---

The longest all-even path can bend at a node without reaching the root.

An even node with downward even chains of lengths two and three can join them into a path of six nodes including itself. A parent can extend only [the longer arm](/posts/teaching-kids-day-86-recursive-algorithm-to-compute-the-maximum-depth-of-binary-tree), not the full bend.

Return one arm to the caller and update a separate best path. An odd node breaks an arm but its children still need checking.

The path through a node and the path a parent may extend have different lengths. If the parent is odd, we still keep the first result as a candidate, but we cannot attach either child arm to that parent.

Draw a root 2 with leaves 4 and 6. The best path through the root uses both leaves. A path arriving from a new parent above 2 can use only one of those arms without revisiting 2.
