---
slug: teaching-kids-day-451-kth-smallest-element-in-a-binary-search-tree-bst-via-recursive-counting-algorithm
title: "Kth Smallest Element in a Binary Search Tree (BST) via Recursive Counting Algorithm"
description: "The size of the left subtree tells us the root's rank."
date: 2022-04-19
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary search trees, Subtree sizes, Order statistics]
lesson:
  day: 451
  titleZh: "通过递归计数算法在二叉搜索树中找第K个最小元素"
  seconds: 675
  youtube: "Er9sgU-U5qg"
  bilibili: https://www.bilibili.com/video/BV1BA4y1Q7Vm/
  xigua: https://www.ixigua.com/7088475175934493198
  helloacm: https://helloacm.com/teaching-kids-programming-kth-smallest-element-in-a-bst-via-recursive-counting-algorithm/
  leetcode: https://leetcode.com/problems/kth-smallest-element-in-a-bst/
  related: [450, 310, 34]
---

The size of the left subtree tells us the root's rank.

With four nodes on the left, the root is fifth in [inorder](/posts/teaching-kids-day-208-binary-tree-inorder-traversal-via-recursion-or-iteration). A request for rank three belongs on the left. A request for rank seven becomes rank two on the right.

Counting subtrees afresh can [repeat a lot of work](/posts/teaching-kids-day-680-the-cache-function-decorator-in-python). If the tree receives many rank queries, consider storing the sizes with its nodes.

Stored sizes turn each comparison into a constant-time decision, but the sizes must stay correct. Inserting one leaf increments the counts along the path to the root, while leaving every unrelated branch alone.

To find a key's rank, start at zero. Each time we turn right, add one for the node we passed and the size of its left subtree. A left turn adds nothing. At the target, add its left subtree's size and one for the target itself.
