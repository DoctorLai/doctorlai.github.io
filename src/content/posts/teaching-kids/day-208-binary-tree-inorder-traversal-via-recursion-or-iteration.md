---
slug: teaching-kids-day-208-binary-tree-inorder-traversal-via-recursion-or-iteration
title: "Binary Tree Inorder Traversal via Recursion or Iteration"
description: "An inorder traversal postpones a parent until its left branch is finished."
date: 2021-06-15
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Inorder traversal, Recursion, Stacks]
lesson:
  day: 208
  titleZh: "中序遍例二叉树的递归和迭代算法"
  seconds: 1008
  youtube: "YJuu9WoMij4"
  bilibili: https://www.bilibili.com/video/BV1aq4y1L7df/
  helloacm: https://helloacm.com/teaching-kids-programming-binary-tree-inorder-traversal-via-recursion-or-iteration/
  leetcode: https://leetcode.com/problems/binary-tree-inorder-traversal/
  related: [29, 310, 450]
---

An inorder traversal postpones a parent until its left branch is finished.

For root B with children A and C, push B, then A, while following left links. Pop and visit A, then B. Move to B's right branch to visit C.

The [stack](/posts/teaching-kids-day-4-reversing-a-list-using-stack) holds the parents whose turn has not arrived. This order is sorted only when the tree also satisfies the [search-tree rule](/posts/teaching-kids-day-27-algorithms-to-search-in-a-binary-search-tree).

The stack never needs to contain all nodes just because we visit all nodes. It holds a path of unfinished work, so a balanced tree needs far fewer pending entries than a chain leaning entirely left.

In a right-leaning chain the root is visited immediately, and the stack can empty between successive nodes. A left-leaning chain of the same length fills the stack before the first value is printed.
