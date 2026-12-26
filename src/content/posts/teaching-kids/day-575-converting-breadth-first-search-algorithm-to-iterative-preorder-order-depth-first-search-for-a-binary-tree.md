---
slug: teaching-kids-day-575-converting-breadth-first-search-algorithm-to-iterative-preorder-order-depth-first-search-for-a-binary-tree
title: "Converting Breadth First Search Algorithm to Iterative Preorder Order (Depth First Search) for a Binary Tree"
description: "Can one small change turn a breadth-first worklist into a preorder traversal?"
date: 2023-03-11
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Preorder traversal, Depth-first search, Breadth-first search]
lesson:
  day: 575
  titleZh: "将广度优先搜索算法转换为二叉树的迭代式的先序遍历(深度优先搜索)"
  seconds: 628
  youtube: "TXMBk6TdHz4"
  bilibili: https://www.bilibili.com/video/BV1Z24y147zr/
  xigua: https://www.ixigua.com/7210540619192599080
  helloacm: https://helloacm.com/teaching-kids-programming-converting-breadth-first-search-algorithm-to-iterative-preorder-order-depth-first-search-for-a-binary-tree/
  leetcode: https://leetcode.com/problems/binary-tree-preorder-traversal/
  related: [29, 152, 654]
---

Can one small change turn a breadth-first worklist into a preorder traversal?

A [queue](/posts/teaching-kids-day-5-introduction-to-queue-data-structure-and-examples) removes the oldest pending node, so it finishes the current level first. A [stack](/posts/teaching-kids-day-4-reversing-a-list-using-stack) removes the newest one, letting the traversal descend immediately.

For preorder, push the right child before the left. On a root A with left child B, right child C and B's child D, the order becomes A, B, D, C.

Use the same tree for both traversals and record the pending nodes just after A is processed. The queue holds B before C, while the stack holds C below B. Both visit B next, but only the stack visits D before C.

Give B a left child D. After visiting B, a queue still has C waiting ahead of D, while a stack puts D on top of C. That is the first point where the two visit orders disagree.
