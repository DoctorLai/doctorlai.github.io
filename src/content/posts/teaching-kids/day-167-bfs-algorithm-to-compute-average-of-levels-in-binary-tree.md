---
slug: teaching-kids-day-167-bfs-algorithm-to-compute-average-of-levels-in-binary-tree
title: "BFS Algorithm to Compute Average of Levels in Binary Tree"
description: "The denominator of a level average must be fixed before processing the level."
date: 2021-05-05
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary trees, Breadth-first search, Level averages]
lesson:
  day: 167
  titleZh: "广度优先计算二叉树每层平均值"
  seconds: 654
  youtube: "0FSbA5Byf1A"
  bilibili: https://www.bilibili.com/video/BV1eK4y1d7Gq/
  helloacm: https://helloacm.com/teaching-kids-programming-breadth-first-search-algorithm-to-compute-average-of-levels-in-binary-tree/
  leetcode: https://leetcode.com/problems/average-of-levels-in-binary-tree/
  related: [168, 125]
---

The denominator of a level average must be fixed before processing the level.

Suppose a [queue](/posts/teaching-kids-day-5-introduction-to-queue-data-structure-and-examples) contains nodes worth 3 and 9. Their [average](/posts/teaching-kids-day-14-compute-the-average-and-median) is 6, regardless of how many children they add to the queue while we visit them.

Save the initial queue length, pop exactly that many entries and divide their sum by the saved length. The new length belongs to the next calculation.

A level containing only the root has the root's own value as its average. If the next level has values 1 and 2, its average should be 1.5. Integer division would lose the half.

Changing one node by 6 increases its level's average by `6 / count`. On a level of three nodes the increase is 2. Every other level should keep its old average.
