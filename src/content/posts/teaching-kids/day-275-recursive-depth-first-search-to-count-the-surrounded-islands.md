---
slug: teaching-kids-day-275-recursive-depth-first-search-to-count-the-surrounded-islands
title: "Recursive Depth First Search to Count the Surrounded Islands"
description: "Land touching the boundary cannot be completely surrounded by water."
date: 2021-09-02
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Islands, Depth-first search, Flood fill]
lesson:
  day: 275
  titleZh: "递归深度优先搜索算法数内陆数"
  seconds: 1363
  youtube: "EAARMg5cZF8"
  bilibili: https://www.bilibili.com/video/BV1b64y1Y77Y/
  helloacm: https://helloacm.com/teaching-kids-programming-recursive-depth-first-search-algorithm-to-count-the-surrounded-islands/
  practice: https://leetcode.com/problems/number-of-closed-islands/
  related: [207, 224]
---

Land touching the boundary cannot be completely surrounded by water.

Start [flood fills](/posts/teaching-kids-day-315-image-flood-fill-via-depth-first-search-dfs-and-breadth-first-search-bfs-algorithm) from land on all four borders and mark everything connected to it. Now any unmarked land starts an enclosed island. Count one for each remaining flood fill.

Try a centre square with a thin channel of land to an edge. Even if most of it looks enclosed, the whole component must be excluded.

There is a second useful border case: a grid with only one row. Every cell is already on the boundary, so no land component can be completely surrounded, however long the row is.

A single narrow channel to the edge is enough to open a whole island. Trace the border fill along that channel. Once it reaches the interior it must keep going until the entire connected patch is marked.
