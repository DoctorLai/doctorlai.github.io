---
slug: teaching-kids-day-28-recursive-algorithm-to-validate-a-binary-search-tree
title: "Recursive Algorithm to Validate a Binary Search Tree"
description: "Checking only a node and its immediate children is not enough to validate a search tree."
date: 2020-12-17
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary search trees, Recursion, Range validation]
lesson:
  day: 28
  titleZh: "二叉搜索树的验证算法 Binary Search Tree"
  seconds: 692
  youtube: "muXN5M7qbDc"
  bilibili: https://www.bilibili.com/video/BV1ut4y1k7iS/
  helloacm: https://helloacm.com/teaching-kids-programmaing-recursive-algorithm-to-validate-a-binary-search-tree/
  leetcode: https://leetcode.com/problems/validate-binary-search-tree/
  related: [511, 27]
---

Checking only a node and its immediate children is not enough to validate a search tree.

Put 5 to the left of 10 and 12 to the right of 5. Each local pair looks reasonable, but 12 sits in the left subtree of 10.

Carry an allowed interval down the tree. That last node must be strictly between 5 and 10, so the violation becomes visible.

A left turn supplies a new upper bound, but it must preserve the lower bound inherited from earlier turns. Start with no finite bounds so that negative keys and very large keys are treated the same way.

Try putting a second copy of the root deep in its left subtree. Under the strict ordering rule it fails even if it is larger than its own parent. Equality at either inherited bound is enough to reject it.
