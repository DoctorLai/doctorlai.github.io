---
slug: teaching-kids-day-472-find-a-corresponding-node-of-a-binary-tree-in-a-clone-of-that-tree-via-recursive-depth-first-search-algorithm
title: "Find a Corresponding Node of a Binary Tree in a Clone of That Tree via Recursive Depth First Search Algorithm"
description: "How do we locate the copy of a particular node when several nodes share its value?"
date: 2022-05-18
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Tree cloning, Depth-first search, Recursion]
lesson:
  day: 472
  titleZh: "递归深度优先搜索算法在二叉树的克隆树中找到对应节点"
  seconds: 859
  youtube: "GH8OOhZfHKQ"
  bilibili: https://www.bilibili.com/video/BV19Y4y1z7Vn/
  xigua: https://www.ixigua.com/7099265851173372453
  helloacm: https://helloacm.com/teaching-kids-programming-find-a-corresponding-node-of-a-binary-tree-in-a-clone-of-that-tree-via-recursive-depth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/find-a-corresponding-node-of-a-binary-tree-in-a-clone-of-that-tree/
  related: [473, 474]
---

How do we locate the copy of a particular node when several nodes share its value?

Walk the original and [cloned trees](/posts/teaching-kids-day-64-revisit-the-symmetric-binary-tree-by-using-clone-and-invert) together. Every left turn in one traversal is a left turn in the other. When the [original reference](/posts/teaching-kids-day-429-pass-by-values-references-or-object-references-in-python) is the target, return its travelling partner.

Test with two equal-valued siblings and select the right one. A value comparison could accidentally return the left copy.

Follow the path `left, right, left` with a finger on each drawing. The same path identifies corresponding nodes even if all their values have been erased. That is the structural fact the paired traversal uses.

Once we find the original target, return its paired node from the copy. Returning the original would pass a value check, so test that the answer actually belongs to the cloned tree.
