---
slug: teaching-kids-day-15-revisit-breadth-first-search-algorithm-via-jump-game
title: "Revisit Breadth First Search Algorithm via Jump Game"
description: "A jump game becomes a graph as soon as we treat positions as vertices."
date: 2020-12-05
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Jump Game, Breadth-first search, Reachability]
lesson:
  day: 15
  titleZh: "广度优先搜索算法 跳跃游戏 Jump Game"
  seconds: 1065
  youtube: "HaEcn2SLITM"
  bilibili: https://www.bilibili.com/video/BV1i64y1f772/
  helloacm: https://helloacm.com/teaching-kids-programming-revisit-breadth-first-search-algorithm-via-a-jumping-game/
  leetcode: https://leetcode.com/problems/jump-game-iii/
  related: [16, 261, 300]
---

A jump game becomes a graph as soon as we treat positions as vertices.

From index 5 in `[4, 2, 3, 0, 3, 1, 2]`, the value 1 lets us reach 4 and 6. From 4 we can reach 1, then 3, where the value is zero.

[Queue each valid index](/posts/teaching-kids-day-5-introduction-to-queue-data-structure-and-examples) only once. Breadth-first search explores paths by jump count, so the first route to zero is also a shortest one.

Count edges rather than positions in the route `5 → 4 → 1 → 3`. We visit four positions but make three jumps, which is why the starting position belongs to layer zero.

To recover a route, write down which index first led to each new position. Starting at the zero and following those notes backwards gives a [shortest route](/posts/teaching-kids-day-501-single-source-shortest-path-algorithm-in-a-directed-unweighted-graph-using-breadth-first-search) in reverse order.
