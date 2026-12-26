---
slug: teaching-kids-day-92-the-left-side-view-of-binary-tree-via-breadth-first-search
title: "The Left Side View of Binary Tree via Breadth First Search"
description: "The left view of a tree contains one visible node per level."
date: 2021-02-19
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary trees, Left side view, Breadth-first search]
lesson:
  day: 92
  titleZh: "广度优先算法计算二叉树左视图"
  seconds: 841
  youtube: "Bgfw7JG46Hg"
  bilibili: https://www.bilibili.com/video/BV1qK4y1S7Ab/
  helloacm: https://helloacm.com/teaching-kids-programming-the-left-side-view-of-binary-tree-via-breadth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/binary-tree-right-side-view/
  related: [428, 205]
---

The left view of a tree contains one visible node per level.

Process [each level from left to right](/posts/teaching-kids-day-7-trees-binary-trees-perfect-binary-trees-and-bfs) and record its first node. If the root has children 2 and 3, but only 3 has a child 7, the left view still includes 7.

Walking only down left links would miss that node. For the linked right-view exercise, change which end of each level you record.

The two views need not be disjoint. In a tree that has exactly one node at every depth, each level begins and ends with the same node, so both views contain the entire chain.

The order in which we [enqueue children](/posts/teaching-kids-day-5-introduction-to-queue-data-structure-and-examples) decides which node is first. Enqueue right before left and taking the first node of each batch now gives the view from the right.
