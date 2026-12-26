---
slug: teaching-kids-day-506-a-light-talk-on-breadth-first-search-uniform-cost-search-and-dijkstra-shortest-path-graph-algorithms
title: "A Light Talk on Breadth First Search, Uniform Cost Search and Dijkstra Shortest Path Graph Algorithms"
description: "Choosing the next vertex depends on what a step costs."
date: 2022-08-03
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Breadth-first search, Uniform-cost search, Dijkstra's algorithm]
lesson:
  day: 506
  titleZh: "浅谈广度优先搜索BFS, 统一成本搜索UCS和 Dijkstra 最短路径算法(图论)"
  seconds: 499
  youtube: "Ovr7iZZuALk"
  bilibili: https://www.bilibili.com/video/BV1nV4y1x712/
  xigua: https://www.ixigua.com/7128022928129851911
  helloacm: https://helloacm.com/teaching-kids-programming-a-light-talk-on-breadth-first-search-uniform-cost-search-and-dijkstra-shortest-path-graph-algorithms/
  practice: https://leetcode.com/problems/network-delay-time/
  related: [387, 505, 270]
---

Choosing the next vertex depends on what a step costs.

With unit edges, a queue processes vertices in increasing distance. Give one direct edge cost 10 and a two-edge alternative cost 4, and the route with fewer edges is no longer cheapest.

Uniform-cost search orders work by accumulated cost and can stop when the goal is settled. Continuing the same process gives Dijkstra distances to the other reachable vertices.

Try giving every edge [the same positive cost](/posts/teaching-kids-day-501-single-source-shortest-path-algorithm-in-a-directed-unweighted-graph-using-breadth-first-search), say 3. The cheapest path is now exactly the one with the fewest edges, and multiplying its edge count by three gives the total cost. A plain queue is enough in this special case.

The stopping rule changes too. A breadth-first walk can settle the distance when a vertex first joins the queue. In a weighted search with nonnegative costs, wait until the [cheapest entry](/posts/teaching-kids-day-42-introduction-to-heap-and-priority-queue) for that vertex comes out.
