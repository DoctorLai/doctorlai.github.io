---
slug: teaching-kids-day-569-binary-tree-zigzag-level-order-traversal-via-breadth-first-search-algorithm
title: "Binary Tree Zigzag Level Order Traversal (via Breadth First Search Algorithm)"
description: "A zigzag traversal changes how we report a level, not which children belong to the next level."
date: 2023-02-19
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary trees, Breadth-first search, Zigzag traversal]
lesson:
  day: 569
  titleZh: "二叉树 Zigzag 层遍历(广度优先搜索算法)"
  seconds: 579
  youtube: "0QnY0qmI6Bk"
  bilibili: https://www.bilibili.com/video/BV17Y4y127k9/
  xigua: https://www.ixigua.com/7203728235807375887
  helloacm: https://helloacm.com/teaching-kids-programming-binary-tree-zigzag-level-order-traversal-via-breadth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/
  related: [468, 210]
---

A zigzag traversal changes how we report a level, not which children belong to the next level.

For levels `[1]`, `[2, 3]` and `[4, 5, 6, 7]`, the output is `[1]`, `[3, 2]`, then `[4, 5, 6, 7]`.

Keep enqueuing children from left to right. Reverse only the collected values on alternate rounds so the next batch is not accidentally reversed too.

An alternative to reversing a completed row is to fill it at the appropriate index. For a row of width `w`, the item visited at position `i` goes to `w - 1 - i` on a backwards level.

Keep two levels separate when changing direction. A root with children B and C might print `C, B` on the second row, but B's children must still enter the [queue](/posts/teaching-kids-day-5-introduction-to-queue-data-structure-and-examples) before C's for the third row.
