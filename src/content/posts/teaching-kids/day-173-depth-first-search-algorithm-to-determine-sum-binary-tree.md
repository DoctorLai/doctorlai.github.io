---
slug: teaching-kids-day-173-depth-first-search-algorithm-to-determine-sum-binary-tree
title: "Depth First Search Algorithm to Determine Sum Binary Tree"
description: "Checking a sum tree recursively requires both a local equality and two valid branches."
date: 2021-05-11
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Sum trees, Depth-first search, Recursion]
lesson:
  day: 173
  titleZh: "深度优先算法检查是否是Sum二叉树"
  seconds: 856
  youtube: "jxt76H8uGRw"
  bilibili: https://www.bilibili.com/video/BV1XN411o7CJ/
  helloacm: https://helloacm.com/teaching-kids-programming-depth-first-search-algorithm-to-determine-sum-binary-tree/
  practice: https://leetcode.com/problems/root-equals-sum-of-children/
  related: [172, 160]
---

Checking a sum tree recursively requires both a local equality and two valid branches.

A node worth 7 above 3 and 4 passes its local test. If that 3 sits above 1 and 1, the left [recursive call](/posts/teaching-kids-day-1-recursion-in-five-minutes) must still reject the whole tree.

Use the children's own values for the equality, not their subtree totals. Which nodes can return true immediately?

[Short-circuiting](/posts/teaching-kids-day-498-recursive-depth-first-search-algorithm-to-evaluate-the-boolean-binary-tree) helps here. If the parent already fails its equality, neither recursive call can change the result, and a failure in the left subtree makes checking the right subtree unnecessary.

A leaf ends the check successfully without comparing its value with zero. Otherwise every nonzero leaf would fail for having two missing children, and almost every useful example would be rejected.
