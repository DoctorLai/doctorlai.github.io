---
slug: teaching-kids-day-97-recursive-algorithm-to-find-the-sum-of-two-numbers-in-bsts
title: "Recursive Algorithm to Find the Sum of Two Numbers in BSTs"
description: "Two search trees give us two separate places to look for a pair."
date: 2021-02-24
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary search trees, Two Sum, Recursion]
lesson:
  day: 97
  titleZh: "递归算法寻找两个二叉搜索树中的和"
  seconds: 665
  youtube: "De1PbMIt350"
  bilibili: https://www.bilibili.com/video/BV1SV411e7si/
  helloacm: https://helloacm.com/teaching-kids-programming-recursive-algorithm-to-find-the-sum-of-two-numbers-in-bsts/
  practice: https://leetcode.com/problems/two-sum-bsts/
  related: [266, 119]
---

Two search trees give us two separate places to look for a pair.

For a target of 13, visiting a 5 in the first tree turns the problem into a search for 8 in the second. Follow the [smaller or larger branch](/posts/teaching-kids-day-27-algorithms-to-search-in-a-binary-search-tree) there as usual.

Two fives from the first tree cannot answer a target of 10 by themselves. The second value must belong to the other tree.

If the trees have very different sizes, try walking the smaller one and searching the larger one. The cost of each lookup depends on the larger tree's height, so a badly skewed tree changes that calculation.

Another approach is to [read one tree in increasing order](/posts/teaching-kids-day-208-binary-tree-inorder-traversal-via-recursion-or-iteration) and the other in decreasing order. If the sum is too small, move only the increasing side. Moving the other would make the shortfall worse.
