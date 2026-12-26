---
slug: teaching-kids-day-125-maximum-level-sum-of-a-binary-tree-using-bfs-algorithm
title: "Maximum Level Sum of a Binary Tree using BFS Algorithm"
description: "The busiest level of a tree need not have the greatest sum."
date: 2021-03-24
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary trees, Breadth-first search, Level sums]
lesson:
  day: 125
  titleZh: "广度优先算法找层节点和最大的那一层"
  seconds: 1107
  youtube: "kbANYFTrUss"
  bilibili: https://www.bilibili.com/video/BV1X64y1U7iZ/
  helloacm: https://helloacm.com/teaching-kids-programming-maximum-level-sum-of-a-binary-tree-using-bfs-algorithm/
  leetcode: https://leetcode.com/problems/maximum-level-sum-of-a-binary-tree/
  related: [126, 167, 51]
---

The busiest level of a tree need not have the greatest sum.

A root worth 8 beats a level containing 6, 5 and -4 because those three nodes total only 7. Finish a whole [queue](/posts/teaching-kids-day-5-introduction-to-queue-data-structure-and-examples) batch before comparing its sum with the best so far.

Initialise from a real level so all-negative trees work. Update only for a strictly larger sum to keep the earliest level on a tie.

Give the root value -4 and its children -1 and -2. Level two wins with -3. A best sum initialised to zero would incorrectly suggest that neither actual level was worth choosing.

A level can win with fewer nodes. Give the root 9 and its two children 5 and 3. We can add the children to the queue immediately, but their values belong to the next subtotal of 8.
