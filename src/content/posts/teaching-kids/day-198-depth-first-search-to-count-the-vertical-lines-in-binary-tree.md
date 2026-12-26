---
slug: teaching-kids-day-198-depth-first-search-to-count-the-vertical-lines-in-binary-tree
title: "Depth First Search to Count the Vertical Lines in Binary Tree"
description: "We can measure the horizontal span of a tree with two running extremes."
date: 2021-06-05
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary trees, Depth-first search, Horizontal distance]
lesson:
  day: 198
  titleZh: "深度优先算法数二叉树竖直线"
  seconds: 534
  youtube: "4b8scUnb7GA"
  bilibili: https://www.bilibili.com/video/BV1By4y137kk/
  helloacm: https://helloacm.com/teaching-kids-programming-depth-first-search-algorithm-to-count-the-vertical-lines-in-binary-tree/
  practice: https://leetcode.com/problems/binary-tree-vertical-order-traversal/
  related: [197, 211]
---

We can measure the horizontal span of a tree with two running extremes.

During a [depth-first walk](/posts/teaching-kids-day-263-find-if-path-exists-in-graph-via-depth-first-search-algorithm), give a left edge displacement -1 and a right edge +1. If the smallest column is -2 and the largest is 1, four columns are occupied.

No column in between can be skipped because every step changes the coordinate by exactly one. An empty tree needs its own zero answer.

A path that alternates left and right can get very deep while touching just two columns. Comparing it with an all-left path of the same length shows why the [height](/posts/teaching-kids-day-86-recursive-algorithm-to-compute-the-maximum-depth-of-binary-tree) alone does not determine the span.

Why can we subtract the two extremes and add one? Every tree edge changes the column by exactly one. A path joining the leftmost and rightmost nodes must therefore pass through each intervening column.
