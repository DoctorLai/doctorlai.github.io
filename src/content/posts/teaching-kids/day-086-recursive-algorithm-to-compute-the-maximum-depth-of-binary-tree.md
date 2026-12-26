---
slug: teaching-kids-day-86-recursive-algorithm-to-compute-the-maximum-depth-of-binary-tree
title: "Recursive Algorithm to Compute the Maximum Depth of Binary Tree"
description: "The depth of a tree depends on its longer branch."
date: 2021-02-13
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary trees, Tree height, Recursion]
lesson:
  day: 86
  titleZh: "递归算法求二叉树的最大深度"
  seconds: 562
  youtube: "Qg5hz_fPkSw"
  bilibili: https://www.bilibili.com/video/BV1vo4y197tJ/
  helloacm: https://helloacm.com/teaching-kids-programming-recursive-algorithm-to-compute-the-maximum-depth-of-the-binary-tree/
  practice: https://leetcode.com/problems/maximum-depth-of-binary-tree/
  related: [87, 337, 397]
---

The depth of a tree depends on its longer branch.

Give an empty tree depth zero. A leaf then has depth one, and a node with left depth 2 and right depth 4 has depth `1 + max(2, 4) = 5`.

Draw a tree with one long branch. Each recursive call keeps a place on the [call stack](/posts/teaching-kids-day-1-recursion-in-five-minutes) until its child returns.

If depth is measured in edges instead, a tree consisting only of its root has depth zero. Ask which convention a problem uses before comparing your answer with somebody else's drawing.

Attach a leaf to the shorter branch and the maximum depth might stay the same. Attach one below a deepest leaf and the depth must grow by exactly one. These two edits make a useful pair of tests.
