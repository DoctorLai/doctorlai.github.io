---
slug: teaching-kids-day-117-breadth-first-search-to-determine-a-univalue-binary-tree
title: "Breadth First Search to Determine a Univalue Binary Tree"
description: "A univalue tree needs only one reference value for the whole traversal."
date: 2021-03-16
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary trees, Breadth-first search, Univalue trees]
lesson:
  day: 117
  titleZh: "广度优先算法检查是否是单值二叉树"
  seconds: 959
  youtube: "7Rlt6p044lU"
  bilibili: https://www.bilibili.com/video/BV1SU4y1p7Wb/
  helloacm: https://helloacm.com/teaching-kids-programming-breadth-first-search-algorithm-to-determine-a-univalue-binary-tree/
  practice: https://leetcode.com/problems/univalued-binary-tree/
  related: [135]
---

A univalue tree needs only one reference value for the whole traversal.

Save the root's value and put it in a [queue](/posts/teaching-kids-day-5-introduction-to-queue-data-structure-and-examples). Each removal compares one node with the saved value before appending its children. A single disagreement ends the search.

Try a tree where the only different node is the last leaf. Counting the visits shows why the worst case is linear even with early exit.

A different shape can expose the cost of the queue. In a chain it holds at most one pending node, while a [perfect tree](/posts/teaching-kids-day-7-trees-binary-trees-perfect-binary-trees-and-bfs) may leave nearly half its nodes waiting together on the last level.

A single node passes whatever its value. For a stronger test, put the only different value on the last leaf in queue order. The search must inspect that leaf before it can safely say yes.
