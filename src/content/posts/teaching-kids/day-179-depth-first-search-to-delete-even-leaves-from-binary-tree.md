---
slug: teaching-kids-day-179-depth-first-search-to-delete-even-leaves-from-binary-tree
title: "Depth First Search to Delete Even Leaves From Binary Tree"
description: "Removing one leaf can turn its parent into another removable leaf."
date: 2021-05-17
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary trees, Tree pruning, Depth-first search]
lesson:
  day: 179
  titleZh: "递归深度优先算法删除二叉树的偶树叶节点"
  seconds: 449
  youtube: "NW-UelsUAyY"
  bilibili: https://www.bilibili.com/video/BV1iA411g7JQ/
  helloacm: https://helloacm.com/teaching-kids-programmign-depth-first-search-algorithm-to-delete-even-leaves-recursively-from-binary-tree/
  leetcode: https://leetcode.com/problems/binary-tree-pruning/
  related: [509, 438]
---

Removing one leaf can turn its parent into another removable leaf.

Consider a chain with values 3, 4 and 6 from top to bottom. Removing the even leaf 6 exposes 4, which must also go. The odd root remains.

Process both children before testing the parent. This [postorder walk](/posts/teaching-kids-day-29-binary-tree-traversal-algorithms) accounts for all the newly exposed leaves in one traversal.

Change the lowest leaf from 6 to 5. It now survives, which keeps the 4 from becoming a leaf. A change to one descendant can therefore affect every deletion on the path back to the root.

The order of the visits matters. With an even root and two even leaf children, checking the root first leaves it behind. Checking it after both children lets one walk remove the entire tree.
