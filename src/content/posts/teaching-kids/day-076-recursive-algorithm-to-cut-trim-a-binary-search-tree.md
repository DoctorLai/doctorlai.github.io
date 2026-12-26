---
slug: teaching-kids-day-76-recursive-algorithm-to-cut-trim-a-binary-search-tree
title: "Recursive Algorithm to Cut/Trim a Binary Search Tree"
description: "A search tree lets us trim an entire branch after one comparison."
date: 2021-02-03
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary search trees, Recursion, Tree pruning]
lesson:
  day: 76
  titleZh: "裁剪二叉搜索树的递归算法"
  seconds: 833
  youtube: "ZbKwMEHKqkY"
  bilibili: https://www.bilibili.com/video/BV1Bf4y1r7Ae/
  helloacm: https://helloacm.com/teaching-kids-programming-recursive-algorithm-to-cut-trim-a-binary-search-tree/
  practice: https://leetcode.com/problems/trim-a-binary-search-tree/
  related: [28, 158, 509]
---

A search tree lets us trim an entire branch after one comparison.

Keep the values from 4 to 8. At a node worth 3, the node and its [whole left subtree](/posts/teaching-kids-day-27-algorithms-to-search-in-a-binary-search-tree) are too small. The trimmed right subtree can take its place.

At a node inside the interval, keep the node and trim both links. Try a tree whose original root lies outside the interval.

The [caller must use the root returned](/posts/teaching-kids-day-429-pass-by-values-references-or-object-references-in-python) by the trimming function. When all keys are below the lower bound, that return value is empty even if the original root still exists elsewhere in memory.

Trimming does not require reinserting the survivors. If 4 is too small but its right child 7 is allowed, that child can take its place. All the retained keys still obey their ancestors' bounds.
