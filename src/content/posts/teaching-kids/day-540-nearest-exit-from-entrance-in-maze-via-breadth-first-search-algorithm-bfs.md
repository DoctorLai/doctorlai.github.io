---
slug: teaching-kids-day-540-nearest-exit-from-entrance-in-maze-via-breadth-first-search-algorithm-bfs
title: "Nearest Exit from Entrance in Maze via Breadth First Search Algorithm (BFS)"
description: "The entrance to a maze may be on the boundary, but it is not an exit for this search."
date: 2022-11-21
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Mazes, Breadth-first search, Shortest paths]
lesson:
  day: 540
  titleZh: "广度优先搜索算法找迷宫入口最近的出口"
  seconds: 1024
  youtube: "mJD_8NFaT1A"
  bilibili: https://www.bilibili.com/video/BV14G4y157Yd/
  xigua: https://www.ixigua.com/7170087898337772043
  helloacm: https://helloacm.com/teaching-kids-programming-nearest-exit-from-entrance-in-maze-via-breadth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/nearest-exit-from-entrance-in-maze/
  related: [542, 159, 543]
---

The entrance to a maze may be on the boundary, but it is not an exit for this search.

Begin at the entrance with distance zero. Each open neighbour joins [the queue](/posts/teaching-kids-day-5-introduction-to-queue-data-structure-and-examples) with one more step. The first different boundary cell reached gives the shortest escape distance.

[Mark cells when adding them](/posts/teaching-kids-day-261-find-if-path-exists-in-graph-by-breadth-first-search-algorithm) so two corridors cannot queue the same square twice. If the queue empties, no exit was reachable.

The smallest awkward maze has just one open square, which is also the entrance. Even though it touches the boundary, the answer is no exit. Adding one neighbouring open boundary square changes the answer to one step.

Imagine that two exits are three moves away. Whichever neighbour order we choose, the queue finishes the first two layers before reaching either exit. The chosen route may change, but its length cannot.
