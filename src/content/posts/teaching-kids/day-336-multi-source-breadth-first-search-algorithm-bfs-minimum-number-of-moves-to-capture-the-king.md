---
slug: teaching-kids-day-336-multi-source-breadth-first-search-algorithm-bfs-minimum-number-of-moves-to-capture-the-king
title: "Multi-source Breadth First Search Algorithm (BFS: Minimum Number of Moves to Capture the King)"
description: "Which knight can reach a target square in the fewest moves?"
date: 2021-11-20
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Multi-source BFS, Knight moves, Shortest paths]
lesson:
  day: 336
  titleZh: "多源广度优先搜索算法(夺王的最少步数)"
  seconds: 1792
  youtube: "lB6DB6xZ-JI"
  bilibili: https://www.bilibili.com/video/BV1R44y1a78z/
  xigua: https://www.ixigua.com/7032794569183855118
  helloacm: https://helloacm.com/teaching-kids-programming-multi-source-breadth-first-search-algorithm-minimum-number-of-moves-to-capture-the-king/
  practice: https://leetcode.com/problems/minimum-knight-moves/
  related: [202, 540]
---

Which knight can reach a target square in the fewest moves?

Put every starting knight into the same [queue](/posts/teaching-kids-day-5-introduction-to-queue-data-structure-and-examples) at distance zero. Their first moves form one shared layer, followed by all new squares two moves away. A visit from any source settles the earliest possible arrival.

On a small board, mark each layer with a different number. Stop when the target first appears, or report that the queue ran out.

If we also want to know which knight arrived first, give each starting square its own label. Copy that label to each newly discovered square. Two simultaneous arrivals give a tie, so the queue order can decide which label survives.

All starting squares belong to distance zero. Running [one search from each knight](/posts/teaching-kids-day-501-single-source-shortest-path-algorithm-in-a-directed-unweighted-graph-using-breadth-first-search) separately would keep revisiting the same squares. A shared queue settles each square the first time any knight reaches it.
