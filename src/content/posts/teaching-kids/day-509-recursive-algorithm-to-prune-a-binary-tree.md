---
slug: teaching-kids-day-509-recursive-algorithm-to-prune-a-binary-tree
title: "Recursive Algorithm to Prune a Binary Tree"
description: "A zero-valued node may have to stay if it leads to a one."
date: 2022-08-07
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary trees, Tree pruning, Recursion]
lesson:
  day: 509
  titleZh: "修剪二叉树的递归算法"
  seconds: 591
  youtube: "jsxbFoCaztc"
  bilibili: https://www.bilibili.com/video/BV12V4y1x7zn/
  xigua: https://www.ixigua.com/7129242867364528671
  helloacm: https://helloacm.com/teaching-kids-programming-recursive-algorithm-to-prune-a-binary-tree/
  leetcode: https://leetcode.com/problems/binary-tree-pruning/
  related: [179, 76]
---

A zero-valued node may have to stay if it leads to a one.

Start with root 0 and children 0 and 1. The left child can be removed, but the right child keeps the root alive. Looking only at the root's value would erase the entire tree.

Prune [both children first](/posts/teaching-kids-day-29-binary-tree-traversal-algorithms). Remove the current node only if its value is zero and both resulting branches are empty.

A useful second test is to run the pruning operation twice. Every remaining subtree already contains a one, so the second pass should leave the tree exactly as it was after the first.

Think about when a parent can decide. Before visiting its children, a zero tells us very little. After both visits, any child that survived is itself evidence that a one exists somewhere below.
