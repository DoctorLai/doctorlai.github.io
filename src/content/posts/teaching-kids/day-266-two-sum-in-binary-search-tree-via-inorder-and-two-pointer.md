---
slug: teaching-kids-day-266-two-sum-in-binary-search-tree-via-inorder-and-two-pointer
title: "Two Sum in Binary Search Tree via Inorder and Two Pointer"
description: "Inorder traversal turns a search tree into a sorted pair-search problem."
date: 2021-08-23
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary search trees, Inorder traversal, Two pointers]
lesson:
  day: 266
  titleZh: "二叉搜索树的双和算法(中序遍例+双指针)"
  seconds: 878
  youtube: "zOLTJyB3BZY"
  bilibili: https://www.bilibili.com/video/BV1N64y1v7Z2/
  helloacm: https://helloacm.com/teaching-kids-programming-two-sum-in-binary-search-tree-via-inorder-and-two-pointer-algorithm/
  practice: https://leetcode.com/problems/two-sum-iv-input-is-a-bst/
  related: [97, 123, 461]
---

Inorder traversal turns a search tree into a sorted pair-search problem.

Suppose the values appear as `[2, 4, 5, 9]`. For target 9, the outer pair is too large. Lower the right end to 5, then raise the left end to 4. The two distinct nodes now match.

Stop before the pointers meet. A single node worth 5 cannot supply both halves of 10.

If the tree contains a single 5, the sorted list has just one position and the two pointers meet immediately. A tree containing 4 and 6 does have a valid pair for 10, even though neither entry is the average twice.

Two simultaneous walks can avoid writing the whole sorted list. [Visit left branches first](/posts/teaching-kids-day-208-binary-tree-inorder-traversal-via-recursion-or-iteration) for the smaller key and right branches first for the larger one. Stop before the two walks use the same node.
