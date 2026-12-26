---
slug: teaching-kids-day-65-convert-a-sorted-list-to-a-balanced-binary-search-tree
title: "Convert a Sorted List to a Balanced Binary Search Tree"
description: "Which value should become the root of a balanced search tree?"
date: 2021-01-23
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary search trees, Tree balancing, Divide and conquer]
lesson:
  day: 65
  titleZh: "把有序列表转换成平衡二叉树的递归算法"
  seconds: 630
  youtube: "4yVFXkNKYmM"
  bilibili: https://www.bilibili.com/video/BV1w54y1x7RR/
  helloacm: https://helloacm.com/teaching-kids-programming-recursive-algorithm-to-convert-a-sorted-list-to-a-balanced-binary-search-tree/
  practice: https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/
  related: [624, 397]
---

Which value should become the root of a balanced search tree?

Choose 4 from `[1, 2, 3, 4, 5, 6, 7]`. The values before it form the left subtree and those after it form the right. Their middle values, 2 and 6, become the next roots.

Pass index bounds instead of [copying slices](/posts/teaching-kids-day-22-list-in-python). How many different middle choices are possible when a range contains two values?

For two keys, either key can be the root. Choosing the lower middle consistently makes the result reproducible without changing its height.

Check the result with an [inorder walk](/posts/teaching-kids-day-208-binary-tree-inorder-traversal-via-recursion-or-iteration). It must reproduce the input exactly. That test checks the ordering, while comparing the heights of the two branches at every node checks the balance.
