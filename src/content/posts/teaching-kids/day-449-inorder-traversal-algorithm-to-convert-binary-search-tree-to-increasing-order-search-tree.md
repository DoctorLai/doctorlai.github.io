---
slug: teaching-kids-day-449-inorder-traversal-algorithm-to-convert-binary-search-tree-to-increasing-order-search-tree
title: "Inorder Traversal Algorithm to Convert Binary Search Tree to Increasing Order Search Tree"
description: "An inorder traversal can turn a search tree into a chain of increasing values."
date: 2022-04-17
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary search trees, Inorder traversal, Tree transformation]
lesson:
  day: 449
  titleZh: "中序遍历算法将二叉搜索树转换为升序搜索树"
  seconds: 584
  youtube: "n7Q_6VQYK9k"
  bilibili: https://www.bilibili.com/video/BV1Wa411v75f/
  xigua: https://www.ixigua.com/7087738899300090398
  helloacm: https://helloacm.com/teaching-kids-programming-inorder-traversal-algorithm-to-convert-binary-search-tree-to-increasing-order-search-tree/
  leetcode: https://leetcode.com/problems/increasing-order-search-tree/
  related: [208, 624]
---

An inorder traversal can turn a search tree into a chain of increasing values.

Keep a pointer to the last node appended. For each visited node, clear its left link and attach it as the previous node's right child. A [dummy head](/posts/teaching-kids-day-48-algorithms-to-remove-nodes-from-a-linked-list) makes the smallest node easy to retrieve.

Save the original right subtree before changing links. A tree with keys 3, 1 and 2 should finish as `1 → 2 → 3`.

When every node has been attached, walk the finished chain using right links only. Each left link should be empty, the values should be in order and the total number of visits should match the original tree size.

The increasing chain keeps the search order but loses balance. With seven keys a [balanced tree](/posts/teaching-kids-day-397-top-down-and-bottom-up-recursive-algorithms-to-determine-a-balanced-binary-tree) can find the largest in three visits. The new chain needs seven visits to reach its last key.
