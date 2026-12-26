---
slug: teaching-kids-day-131-bfs-algorithm-to-check-the-completeness-of-a-binary-tree
title: "BFS Algorithm to Check the Completeness of a Binary Tree"
description: "A complete binary tree has no occupied position after its first gap in level order."
date: 2021-03-30
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Complete binary trees, Breadth-first search, Level order]
lesson:
  day: 131
  titleZh: "广度优先算法来判断是否是完整二叉树"
  seconds: 1186
  youtube: "t2f8Aee0yVM"
  bilibili: https://www.bilibili.com/video/BV1N64y1Q7JG/
  helloacm: https://helloacm.com/teaching-kids-programming-breadth-first-search-algorithm-to-check-the-completeness-of-a-binary-tree/
  practice: https://leetcode.com/problems/check-completeness-of-a-binary-tree/
  related: [7, 622]
---

A complete binary tree has no occupied position after its first gap in level order.

Read the child slots from left to right. Once a missing child appears, set a flag. If any later slot contains a node, the tree cannot be complete.

A root with a left child only passes. Move that same child to the right and the empty left slot now comes first.

Number the occupied slots as in a one-based [array heap](/posts/teaching-kids-day-259-how-to-verify-a-max-heap). A complete tree of five nodes must fill slots 1 through 5. Seeing a node in slot 6 means some earlier slot is missing.

Once we start reading a new level, can we clear the gap flag? A root with only a left child and a grandchild on the far left shows why we cannot. The empty slot above the grandchild already rules out completeness.
