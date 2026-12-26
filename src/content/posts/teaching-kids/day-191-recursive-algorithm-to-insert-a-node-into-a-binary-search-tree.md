---
slug: teaching-kids-day-191-recursive-algorithm-to-insert-a-node-into-a-binary-search-tree
title: "Recursive Algorithm to Insert a Node into a Binary Search Tree"
description: "A failed search in a binary search tree tells us where to insert the new value."
date: 2021-05-29
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary search trees, Insertion, Recursion]
lesson:
  day: 191
  titleZh: "二叉搜索树插入一个节点的递归算法"
  seconds: 694
  youtube: "R9ckJICcRFY"
  bilibili: https://www.bilibili.com/video/BV1FQ4y1d7ug/
  helloacm: https://helloacm.com/teaching-kids-programming-insert-a-node-into-a-binary-search-tree-via-recursion/
  practice: https://leetcode.com/problems/insert-into-a-binary-search-tree/
  related: [27, 28]
---

A failed search in a binary search tree tells us where to insert the new value.

Insert 6 under root 8 with left child 3. Go left at 8, right at 3 and replace the empty link with a new leaf.

In a recursive version return the updated subtree root at each step. Assigning that return value is especially important when the original tree is empty.

Insert a value that is already present and decide on a rule before coding. Returning the existing node leaves the tree unchanged, whereas storing a separate count lets us remember repeated insertions without violating a strict order.

Insert into an empty tree first. The new node must become the root. Returning that node also solves the [recursive case](/posts/teaching-kids-day-1-recursion-in-five-minutes): a parent simply assigns the returned root to its missing child link.
