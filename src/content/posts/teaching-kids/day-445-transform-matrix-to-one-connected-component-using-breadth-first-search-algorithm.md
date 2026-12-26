---
slug: teaching-kids-day-445-transform-matrix-to-one-connected-component-using-breadth-first-search-algorithm
title: "Transform Matrix to One Connected Component using Breadth First Search Algorithm"
description: "A queue can count colour regions without changing their original colours."
date: 2022-04-12
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Connected components, Breadth-first search, Flood fill]
lesson:
  day: 445
  titleZh: "使用广度优先搜索算法将矩阵转换为一个连通分量"
  seconds: 672
  youtube: "jJOiOUSo3lI"
  bilibili: https://www.bilibili.com/video/BV1aS4y1Y7SJ/
  xigua: https://www.ixigua.com/7085734678241477151
  helloacm: https://helloacm.com/teaching-kids-programming-transform-matrix-to-one-connected-component-using-breadth-first-search-algorithm/
  practice: https://leetcode.com/problems/number-of-islands/
  related: [444, 207, 315]
---

A queue can count colour regions without changing their original colours.

Start at an unvisited cell and enqueue only neighbours with the same colour. Mark them when they enter the queue. When it empties, increase that colour's region count by one.

To recolour every other region directly to the final colour, subtract the largest region count from the total. Test a [checkerboard](/posts/teaching-kids-day-416-how-to-draw-a-chess-board-using-python-and-turtle-graphics) where diagonals do not connect.

A solid rectangle has only one region, so the answer is zero regardless of its size. In a two-by-two checkerboard there are four regions and either colour can be kept, giving two changes.

Put the starting cell into the queue and mark it straight away. In a square patch, two different neighbours can discover the opposite corner. [Marking on arrival](/posts/teaching-kids-day-261-find-if-path-exists-in-graph-by-breadth-first-search-algorithm) keeps that corner out of the queue a second time.
