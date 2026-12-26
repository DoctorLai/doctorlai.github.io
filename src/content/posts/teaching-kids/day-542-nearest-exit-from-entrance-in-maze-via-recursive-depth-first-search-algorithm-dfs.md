---
slug: teaching-kids-day-542-nearest-exit-from-entrance-in-maze-via-recursive-depth-first-search-algorithm-dfs
title: "Nearest Exit from Entrance in Maze via Recursive Depth First Search Algorithm (DFS)"
description: "A depth-first maze search must keep looking after finding an exit."
date: 2022-11-28
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Mazes, Depth-first search, Shortest paths]
lesson:
  day: 542
  titleZh: "深度优先搜索算法找迷宫入口最近的出口(递归)"
  seconds: 822
  youtube: "fZnSWurPn24"
  bilibili: https://www.bilibili.com/video/BV1c14y1J7hp/
  xigua: https://www.ixigua.com/7172696384355697204
  helloacm: https://helloacm.com/teaching-kids-programming-nearest-exit-from-entrance-in-maze-via-depth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/nearest-exit-from-entrance-in-maze/
  related: [540, 543, 159]
---

A depth-first maze search must keep looking after finding an exit.

Imagine two corridors of lengths six and two from the entrance. Exploring the longer one first gives an upper bound of six, not the answer. A shorter arrival at a junction can still improve the result.

Keep the best distance found for each square and abandon a visit only when it cannot improve that distance. Exclude the entrance itself.

A useful test maze has two corridors that join before the exit. If the long route reaches the junction first, the short route must still be allowed to update its distance. A permanent [yes-or-no visited flag](/posts/teaching-kids-day-552-check-if-there-is-a-path-with-equal-number-of-0s-and-1s-breadth-first-search-algorithm) would prevent that improvement.

A square of open cells can send a walk back to where it began. If our best recorded distance to a cell is 3 and a new route takes 5, every possible continuation is already cheaper from the earlier arrival.
