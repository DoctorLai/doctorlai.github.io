---
slug: teaching-kids-day-139-find-the-inorder-successor-of-a-binary-search-tree
title: "Find the Inorder Successor of a Binary Search Tree"
description: "Which node comes immediately after a given value in sorted tree order?"
date: 2021-04-07
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary search trees, Inorder traversal, Successor queries]
lesson:
  day: 139
  titleZh: "在二叉搜索树中查找后继节点的算法"
  seconds: 1285
  youtube: "XCFkt1E7qEQ"
  bilibili: https://www.bilibili.com/video/BV1Rv411j7mG/
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-find-the-inorder-successor-of-a-binary-search-tree/
  practice: https://leetcode.com/problems/inorder-successor-in-bst/
  related: [583, 449]
---

Which node comes immediately after a given value in sorted tree order?

If 8 has a right subtree, the leftmost node in that subtree follows 8. Without a right subtree, search upwards for the first ancestor reached from its left side.

When [searching down from the root](/posts/teaching-kids-day-27-algorithms-to-search-in-a-binary-search-tree), remember the last larger candidate instead. The maximum node has no successor.

Suppose the search for 7 goes left from 10 and then right from 5. Keep 10 as the candidate at the first turn. The right turn cannot replace it with 5 because 5 is already too small.

[List the keys in order](/posts/teaching-kids-day-208-binary-tree-inorder-traversal-via-recursion-or-iteration) as a check. For `2, 5, 9, 14`, the successor of 5 is 9 even though no node holds 6. The next key need not be the next integer.
