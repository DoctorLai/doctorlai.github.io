---
slug: teaching-kids-day-207-depth-first-search-algorithm-to-count-the-number-of-islands
title: "Depth First Search Algorithm to Count the Number of Islands"
description: "How can we count islands without counting every beach separately?"
date: 2021-06-14
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Islands, Depth-first search, Flood fill]
lesson:
  day: 207
  titleZh: "深度优先算法数岛屿数量"
  seconds: 830
  youtube: "sTks-gdQ-MQ"
  bilibili: https://www.bilibili.com/video/BV1C54y1G7fx/
  helloacm: https://helloacm.com/teaching-kids-programming-depth-first-search-algorithm-to-count-the-number-of-islands/
  leetcode: https://leetcode.com/problems/number-of-islands/
  related: [275, 224, 445]
---

How can we count islands without counting every beach separately?

Sweep the grid. Each unvisited land cell begins one island. A [depth-first search](/posts/teaching-kids-day-263-find-if-path-exists-in-graph-via-depth-first-search-algorithm) marks all its connected land before the sweep resumes, so a second cell from that island will not start another count.

Put two land cells on opposite corners of a two-by-two grid. With edge neighbours only, they form two islands.

An island consisting of all the cells in a long, winding corridor can make the recursion unusually deep. An [explicit stack](/posts/teaching-kids-day-673-reachable-nodes-with-restrictions-graph-theory-iterative-depth-first-search-algorithm-undirected-unweighted-graph) keeps the same marking rule while avoiding a Python call for every turn in the corridor.

Two land cells touching only at a corner count as separate islands when movement is limited to up, down, left and right. A two-by-two diagonal is the smallest drawing that catches an extra direction.
