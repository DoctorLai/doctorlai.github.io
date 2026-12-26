---
slug: teaching-kids-day-7-trees-binary-trees-perfect-binary-trees-and-bfs
title: "Trees-Binary Trees-Perfect Binary Trees and BFS"
description: "How many nodes fit on each floor of a perfect binary tree?"
date: 2020-11-27
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Perfect binary trees, Breadth-first search, Powers of two]
lesson:
  day: 7
  titleZh: "树和广度优先搜索算法"
  seconds: 1342
  youtube: "QsBoaOZsQ7w"
  bilibili: https://www.bilibili.com/video/BV17t4y1Y7Mg/
  helloacm: https://helloacm.com/teaching-kids-programming-introduction-to-trees-binary-trees-perfect-binary-trees-and-bfs/
  practice: https://leetcode.com/problems/binary-tree-level-order-traversal/
  related: [29, 87, 131]
---

How many nodes fit on each floor of a perfect binary tree?

Begin with one root. Every non-leaf has two children, so the next two levels hold two and four nodes. A breadth-first traversal [queues the children](/posts/teaching-kids-day-5-introduction-to-queue-data-structure-and-examples) behind the nodes already waiting.

Save the queue length before processing a level. If the last level contains only three nodes, the traversal still works, but the tree is no longer perfect.

One more level would add eight nodes, bringing the total to fifteen. In a perfect tree the bottom level alone has one more node than [all the earlier levels combined](/posts/teaching-kids-day-422-sum-of-geometric-progression-math-proof-and-python-function).

A missing child needs no placeholder in a level listing. If B has only a right child and C only a left child, enqueue those two children in that order. They will appear side by side on the next line.
