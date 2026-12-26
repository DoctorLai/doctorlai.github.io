---
slug: teaching-kids-day-159-escape-maze-by-breadth-first-search-algorithm
title: "Escape Maze by Breadth First Search Algorithm"
description: "In an unweighted maze, the first visit to a square can settle its shortest distance."
date: 2021-04-27
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Mazes, Breadth-first search, Shortest paths]
lesson:
  day: 159
  titleZh: "广度优先算法找迷宫出路"
  seconds: 1352
  youtube: "AzhaTRKy2v0"
  bilibili: https://www.bilibili.com/video/BV1np4y1b7d6/
  helloacm: https://helloacm.com/teaching-kids-programming-escape-maze-by-breadth-first-search-algorithm/
  practice: https://leetcode.com/problems/nearest-exit-from-entrance-in-maze/
  related: [540, 542, 556]
---

In an unweighted maze, the first visit to a square can settle its shortest distance.

Start with the entrance at distance zero. Mark each open neighbour when it joins [the queue](/posts/teaching-kids-day-5-introduction-to-queue-data-structure-and-examples), carrying the previous distance plus one. Walls never enter the queue.

Draw a corridor that loops back on itself. [Marking on insertion](/posts/teaching-kids-day-261-find-if-path-exists-in-graph-by-breadth-first-search-algorithm) prevents two different routes from repeatedly adding the same square.

If the question counts squares rather than moves, a path of four moves visits five squares. The starting distance must reflect that choice. Test a single open square first to settle the convention.

In the nearest-exit exercise, the entrance itself does not count as an exit. Start it at distance zero and test newly reached boundary cells. Otherwise an entrance on the edge would always answer its own question.
