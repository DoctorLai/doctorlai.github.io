---
slug: teaching-kids-day-129-breadth-first-search-to-find-the-only-child-in-binary-tree
title: "Breadth First Search to Find the Only Child in Binary Tree"
description: "How can a breadth-first traversal recognise an only child before it even reaches that child?"
date: 2021-03-28
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary trees, Breadth-first search, Only children]
lesson:
  day: 129
  titleZh: "广度优先算法找单孩子节点"
  seconds: 925
  youtube: "Kc0W1x-2tuw"
  bilibili: https://www.bilibili.com/video/BV1kU4y1a757/
  helloacm: https://helloacm.com/teaching-kids-programming-breadth-first-search-algorithm-to-find-the-only-child-in-binary-tree/
  practice: https://leetcode.com/problems/binary-tree-level-order-traversal/
  related: [130, 122]
---

How can a breadth-first traversal recognise an only child before it even reaches that child?

Look at the parent when it leaves the [queue](/posts/teaching-kids-day-5-introduction-to-queue-data-structure-and-examples). If exactly one child pointer is present, count one. Enqueue the existing children whether or not they were counted.

A chain of four nodes has three only children. The root never contributes, because it is not anybody's child.

Compare a root that has two leaf children with a three-node chain. Both drawings contain three nodes and two edges, yet the first has no only children and the second has two.

A level with two nodes can contain two only children. Draw a root with two children, then give each of those children just one child. The level size alone cannot tell us who shares a parent.
