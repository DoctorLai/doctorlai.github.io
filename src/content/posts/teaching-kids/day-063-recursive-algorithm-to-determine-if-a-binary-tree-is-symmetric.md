---
slug: teaching-kids-day-63-recursive-algorithm-to-determine-if-a-binary-tree-is-symmetric
title: "Recursive Algorithm to Determine if a Binary Tree is Symmetric"
description: "Two branches can have identical values and still fail the mirror test."
date: 2021-01-21
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary trees, Mirror symmetry, Recursion]
lesson:
  day: 63
  titleZh: "递归算法检查二叉树是否对称"
  seconds: 432
  youtube: "Z8Bh4YeTH_0"
  bilibili: https://www.bilibili.com/video/BV1TK4y1s7XD/
  helloacm: https://helloacm.com/teaching-kids-programming-recursive-algorithm-to-determine-if-a-binary-tree-is-symmetric/
  leetcode: https://leetcode.com/problems/symmetric-tree/
  related: [560, 64]
---

Two branches can have identical values and still fail the mirror test.

Suppose both children are 2 and both have only a left child worth 3. The outer left 3 needs a matching outer right 3, which is missing.

Compare a pair of nodes at a time. Both absent succeeds, exactly one absent fails, and equal values let us [recurse on the two crosswise pairs](/posts/teaching-kids-day-1-recursion-in-five-minutes).

Trace the two calls for the grandchildren of a symmetric root. The outer call compares left-left with right-right, whereas the inner one compares left-right with right-left. Pairing the two left children would [test equality](/posts/teaching-kids-day-216-recursive-dfs-algorithm-to-check-if-two-binary-trees-are-same) instead.

Two equal grandchildren on the same side of their respective parents can be misleading. Draw both as left children and then move one to the right. The list of values stays fixed while the symmetry changes.
