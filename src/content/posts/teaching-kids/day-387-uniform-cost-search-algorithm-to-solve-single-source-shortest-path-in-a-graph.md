---
slug: teaching-kids-day-387-uniform-cost-search-algorithm-to-solve-single-source-shortest-path-in-a-graph
title: "Uniform Cost Search Algorithm to Solve Single-Source Shortest Path in a Graph"
description: "The shortest route by cost need not have the fewest stops."
date: 2022-01-18
updated: 2026-12-26
tags: [Teaching Kids Programming, Heaps, Uniform-cost search, Priority queues, Shortest paths]
lesson:
  day: 387
  titleZh: "权重图中单源最短路径的统一成本搜索算法(UCS)"
  seconds: 902
  youtube: "cnuwrTReKsM"
  bilibili: https://www.bilibili.com/video/BV12F411p7ah/
  xigua: https://www.ixigua.com/7054677461459534350
  helloacm: https://helloacm.com/teaching-kids-programming-uniform-cost-search-algorithm-to-solve-shortest-path-in-a-graph/
  practice: https://leetcode.com/problems/network-delay-time/
  related: [505, 506, 270]
---

The shortest route by cost need not have the fewest stops.

A direct edge from A to C costs 9. Edges from A to B and B to C cost 2 and 3. A [priority queue](/posts/teaching-kids-day-42-introduction-to-heap-and-priority-queue) examines the route through B first because its accumulated cost is lower.

With nonnegative costs, accept a destination when its cheapest entry comes out of the queue, not when it first goes in.

There may be two entries for the same vertex in the heap, one for a newly improved route and one for the old route. Compare the popped cost with the recorded best cost before expanding any neighbours.

The network delay exercise needs the last arrival. If the heap empties with an unvisited vertex, the message never arrived there. The largest **finite** distance would only describe the [reachable part of the network](/posts/teaching-kids-day-261-find-if-path-exists-in-graph-by-breadth-first-search-algorithm).
