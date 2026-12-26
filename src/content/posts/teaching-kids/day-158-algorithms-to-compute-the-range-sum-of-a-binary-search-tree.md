---
slug: teaching-kids-day-158-algorithms-to-compute-the-range-sum-of-a-binary-search-tree
title: "Algorithms to Compute the Range Sum of a Binary Search Tree"
description: "A range sum in a search tree can skip branches that cannot contribute."
date: 2021-04-26
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary search trees, Range sum queries, Tree pruning]
lesson:
  day: 158
  titleZh: "二叉搜索树区间求和的算法"
  seconds: 1004
  youtube: "R2I-Rm2BJP0"
  bilibili: https://www.bilibili.com/video/BV1Fq4y1J7TW/
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-compute-the-range-sum-of-a-binary-search-tree/
  practice: https://leetcode.com/problems/range-sum-of-bst/
  related: [27, 76]
---

A range sum in a search tree can skip branches that cannot contribute.

For an [inclusive interval](/posts/teaching-kids-day-36-compute-the-intersection-of-the-intervals) from 6 to 10, a node worth 5 rules out its entire left subtree. A node worth 12 rules out its right one. Inside the interval, add the node and inspect both relevant branches.

Test a value equal to either endpoint so a strict comparison does not silently drop it.

A useful extreme test is an interval whose endpoints are the same. With distinct keys the answer is either that one key or zero. A tree entirely inside the interval should give the sum of every key.

At a key equal to the lower limit, include its value but skip its left branch. With distinct keys everything on that side is strictly too small. The upper limit gives the mirror case.
