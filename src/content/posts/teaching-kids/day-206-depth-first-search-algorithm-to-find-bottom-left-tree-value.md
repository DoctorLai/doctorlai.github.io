---
slug: teaching-kids-day-206-depth-first-search-algorithm-to-find-bottom-left-tree-value
title: "Depth First Search Algorithm to Find Bottom Left Tree Value"
description: "A left-first walk can find the deepest leftmost node without keeping a queue."
date: 2021-06-13
updated: 2026-12-28
tags: [Teaching Kids Programming, Trees, Binary trees, Depth-first search, Bottom-left node]
lesson:
  day: 206
  titleZh: "深度优先算法求二叉树左下角值"
  seconds: 852
  youtube: "dw2H80dC6Oc"
  bilibili: https://www.bilibili.com/video/BV1zb4y1d7Jv/
  helloacm: https://helloacm.com/teaching-kids-programming-depth-first-search-algorithm-to-find-bottom-left-tree-value/
  practice: https://leetcode.com/problems/find-bottom-left-tree-value/
  related: [205, 428, 470]
---

A left-first walk can find the deepest leftmost node without keeping a queue.

Record a node whenever its depth exceeds the largest depth seen. Visiting the left subtree first ensures that the first visit to a new depth is also its leftmost visit.

The comparison must be strict. Replacing a saved node on an equal depth would let a later right-hand node steal its place.

A depth record should change only when the traversal descends to a new level. If the root is at depth zero, start the record below zero so even a one-node tree produces an answer.

Reversing the order of the two [recursive calls](/posts/teaching-kids-day-1-recursion-in-five-minutes) produces the bottom-right value with the same depth test. On a tree with two deepest leaves, try both orders to see which tie gets kept.
