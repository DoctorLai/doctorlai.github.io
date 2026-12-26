---
slug: teaching-kids-day-654-pseudo-palindromic-paths-in-a-binary-tree-breadth-first-search-algorithm-iterative-preorder-reversed-preorder
title: "Pseudo-Palindromic Paths in a Binary Tree (Breadth First Search Algorithm, Iterative Preorder/Reversed Preorder)"
description: "A queue entry can carry the parity history of one tree path."
date: 2023-12-08
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Palindromes, Breadth-first search, Bitmasks]
lesson:
  day: 654
  titleZh: "二叉树中的伪回文路径(广度优先搜索算法, 迭代先序遍历/反向先序遍历)"
  seconds: 1402
  youtube: "V-qCKsyei34"
  bilibili: https://www.bilibili.com/video/BV1ac411t7kW/
  xigua: https://www.ixigua.com/7320944195777561124
  helloacm: https://helloacm.com/teaching-kids-programming-pseudo-palindromic-paths-in-a-binary-tree-breadth-first-search-algorithm-iterative-preorder-reversed-preorder/
  leetcode: https://leetcode.com/problems/pseudo-palindromic-paths-in-a-binary-tree/
  related: [651, 575]
---

A queue entry can carry the parity history of one tree path.

Start with the root and its digit bit toggled. For every child, copy the parent's mask and toggle the child's digit. A leaf with zero or one [set bit](/posts/teaching-kids-day-79-compute-the-number-of-set-bits-in-an-integer) contributes one answer.

A stack processes these same entries in a different order. Try reversing the order of the children and verify that the final count is unchanged.

A path ending beside another leaf may differ by only the final digit. Start both child calculations with the unchanged parent mask. Reusing a mask already toggled for the first child would make the second path depend on visit order.

Suppose the path so far contains 2 and 3. A leaf labelled 2 leaves just 3 unmatched, while a leaf labelled 4 leaves [three unmatched digits](/posts/teaching-kids-day-45-palindrome-permutation-algorithm). One parent can therefore lead to both a success and a failure.
