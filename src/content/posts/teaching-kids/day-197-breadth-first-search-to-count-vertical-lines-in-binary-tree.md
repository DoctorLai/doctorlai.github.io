---
slug: teaching-kids-day-197-breadth-first-search-to-count-vertical-lines-in-binary-tree
title: "Breadth First Search to Count Vertical Lines in Binary Tree"
description: "How many different vertical lines pass through a drawn binary tree?"
date: 2021-06-04
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary trees, Breadth-first search, Horizontal distance]
lesson:
  day: 197
  titleZh: "广度优先算法数二叉树竖直线"
  seconds: 526
  youtube: "vPrIq2rMyFY"
  bilibili: https://www.bilibili.com/video/BV1544y167na/
  helloacm: https://helloacm.com/teaching-kids-programming-breadth-first-search-algorithm-to-count-the-vertical-lines-in-binary-tree/
  practice: https://leetcode.com/problems/binary-tree-vertical-order-traversal/
  related: [198, 210]
---

How many different vertical lines pass through a drawn binary tree?

Label the root column zero. Subtract one for a left edge and add one for a right edge. A left child followed by a right child returns to column zero.

Carry the column in each [queue entry](/posts/teaching-kids-day-5-introduction-to-queue-data-structure-and-examples). A [set of columns](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) counts lines, while counting the nodes themselves would count the centre line twice.

A right step followed by a left step also returns to zero. Draw both grandchildren on the same vertical line as the root: the three nodes share a column even though they occupy different branches.

To list the nodes instead of just counting lines, keep a list for each column. Breadth-first order puts shallower nodes first. Enqueuing left before right also settles ties within a row.
