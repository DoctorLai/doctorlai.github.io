---
slug: teaching-kids-day-159-escape-maze-by-breadth-first-search-algorithm
title: "Escape Maze by Breadth First Search Algorithm"
description: "In an unweighted maze, the first visit to a square can settle its shortest distance."
date: 2021-04-27
tags: [Teaching Kids Programming, Graphs]
lesson:
  day: 159
  titleZh: "广度优先算法找迷宫出路"
  seconds: 1352
  youtube: "AzhaTRKy2v0"
  bilibili: https://www.bilibili.com/video/BV1np4y1b7d6/
  helloacm: https://helloacm.com/teaching-kids-programming-escape-maze-by-breadth-first-search-algorithm/
  practice: https://leetcode.com/problems/nearest-exit-from-entrance-in-maze/
---

In an unweighted maze, the first visit to a square can settle its shortest distance.

Start with the entrance at distance zero. Mark each open neighbour when it joins the queue, carrying the previous distance plus one. Walls never enter the queue.

Draw a corridor that loops back on itself. Marking on insertion prevents two different routes from repeatedly adding the same square.

If the question counts squares rather than moves, a path of four moves visits five squares. The starting distance must reflect that choice. Test a single open square first to settle the convention.
