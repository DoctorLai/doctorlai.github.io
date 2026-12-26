---
slug: teaching-kids-day-584-closest-binary-search-tree-value-iterative-and-recursive-inorder-traversal-algorithm
title: "Closest Binary Search Tree Value (Iterative and Recursive Inorder Traversal Algorithm)"
description: "A sorted stream lets us stop once we have passed the target."
date: 2023-04-10
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary search trees, Inorder traversal, Closest value]
lesson:
  day: 584
  titleZh: "查找二叉搜索树中最接近的节点(迭代+递归中序遍历)"
  seconds: 1102
  youtube: "UpRCrFPRlEE"
  bilibili: https://www.bilibili.com/video/BV1xh411E7wM/
  xigua: https://www.ixigua.com/7223505604097081859
  helloacm: https://helloacm.com/teaching-kids-programming-closest-binary-search-tree-value-iterative-and-recursive-inorder-traversal-algorithm/
  leetcode: https://leetcode.com/problems/closest-binary-search-tree-value/
  related: [583, 208]
---

A sorted stream lets us stop once we have passed the target.

Visit a [search tree](/posts/teaching-kids-day-27-algorithms-to-search-in-a-binary-search-tree) in order while retaining the previous value. For target 6.2, the visits 2, 4 and 7 reveal a bracket. Compare 4 and 7; there is no need to inspect a later 10.

A recursive traversal and an [explicit stack](/posts/teaching-kids-day-4-reversing-a-list-using-stack) can produce the same stream. Check the case where every key lies below the target.

If the target is exactly a key in the tree, the distance is zero and there is nothing left to improve. In a streaming walk this gives an immediate stopping condition, even when many larger nodes remain.

Try a target of 6 between keys 4 and 8. Both are two units away. If ties favour the smaller key, an increasing walk should keep 4 instead of replacing it when 8 arrives.
