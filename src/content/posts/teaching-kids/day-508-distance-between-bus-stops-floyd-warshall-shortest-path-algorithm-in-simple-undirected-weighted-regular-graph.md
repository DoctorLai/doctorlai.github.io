---
slug: teaching-kids-day-508-distance-between-bus-stops-floyd-warshall-shortest-path-algorithm-in-simple-undirected-weighted-regular-graph
title: "Distance Between Bus Stops (Floyd Warshall Shortest Path Algorithm in Simple Undirected Weighted Regular Graph)"
description: "What would an all-pairs algorithm do on a bus loop?"
date: 2022-08-06
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Floyd-Warshall, All-pairs shortest paths, Circular routes]
lesson:
  day: 508
  titleZh: "公共汽车站之间的距离(简单无向加权正则图中的 Floyd Warshall 多源最短路径算法)"
  seconds: 677
  youtube: "TQCrwL-MZGI"
  bilibili: https://www.bilibili.com/video/BV19G4y1v7ZN/
  xigua: https://www.ixigua.com/7129072078061306404
  helloacm: https://helloacm.com/teaching-kids-programming-distance-between-bus-stops-floyd-warshal-shortest-path-in-simple-undirected-weighted-regular-graph/
  leetcode: https://leetcode.com/problems/distance-between-bus-stops/
  related: [504, 500, 270]
---

What would an all-pairs algorithm do on a bus loop?

For four stops, put the adjacent distances in both directions of a four-by-four table. Set the diagonal to zero and initially mark non-neighbours unreachable. Allow each stop in turn as an intermediate.

Compare the result for opposite stops with the two direct sums around the loop. The general algorithm works, but the circular structure permits a simpler calculation.

In a two-way loop the final table should be symmetric, with zeroes down its diagonal. If the distance from A to B differs from the distance from B to A, check that [both directions of each road](/posts/teaching-kids-day-44-introduction-to-graph-data-structure) were entered.

If an extra road connects two non-neighbouring stops, the shorter of the two old arcs need no longer be optimal. Add the road in both directions before running the distance updates. The same table can now find the shortcut.
