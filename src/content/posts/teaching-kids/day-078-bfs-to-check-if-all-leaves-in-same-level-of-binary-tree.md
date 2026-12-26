---
slug: teaching-kids-day-78-bfs-to-check-if-all-leaves-in-same-level-of-binary-tree
title: "BFS to Check if All Leaves in Same Level of Binary Tree"
description: "Breadth-first search can test leaf depths without storing a depth on each node."
date: 2021-02-05
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary trees, Breadth-first search, Leaf depth]
lesson:
  day: 78
  titleZh: "广度优先算法检查二叉树的叶子节点是否为同一层"
  seconds: 893
  youtube: "5p91fQ3Tabw"
  bilibili: https://www.bilibili.com/video/BV1Qt4y1B7Pv/
  helloacm: https://helloacm.com/teaching-kids-programming-breadth-first-search-algorithm-to-check-if-all-leaves-in-same-level-of-binary-tree/
  practice: https://leetcode.com/problems/binary-tree-level-order-traversal/
  related: [77, 87]
---

Breadth-first search can test leaf depths without storing a depth on each node.

Process the queue [one whole level at a time](/posts/teaching-kids-day-7-trees-binary-trees-perfect-binary-trees-and-bfs). If a level contains a leaf and a node with children, a deeper leaf must exist, so the answer is already no.

Try a level containing two leaves and nothing else. The queue empties after that level, which is exactly the successful case.

One useful flag is “have I seen a leaf in this batch?” Finish the batch before deciding, since leaves and parents can appear in either order. If the flag is set and the next queue is nonempty, the test fails.

The queue can also produce the list of values at each depth. Save the values from one batch together before starting the next. A level with just one node still gets its own list.
