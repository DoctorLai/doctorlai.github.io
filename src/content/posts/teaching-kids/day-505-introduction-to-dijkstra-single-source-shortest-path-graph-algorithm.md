---
slug: teaching-kids-day-505-introduction-to-dijkstra-single-source-shortest-path-graph-algorithm
title: "Introduction to Dijkstra Single Source Shortest Path Graph Algorithm"
description: "Why can Dijkstra's algorithm finalise the nearest unsettled vertex?"
date: 2022-08-02
updated: 2026-12-26
tags: [Teaching Kids Programming, Heaps, Dijkstra's algorithm, Shortest paths, Priority queues]
lesson:
  day: 505
  titleZh: "Dijkstra 单源最短路径(SSSP图算法)"
  seconds: 918
  youtube: "yXLYX2EAYI0"
  bilibili: https://www.bilibili.com/video/BV15T41177qu/
  xigua: https://www.ixigua.com/7127542165642674695
  helloacm: https://helloacm.com/teaching-kids-programming-introduction-to-dijkstra-single-source-shortest-path-graph-algorithm/
  practice: https://leetcode.com/problems/network-delay-time/
  related: [387, 506, 270]
---

Why can Dijkstra's algorithm finalise the nearest unsettled vertex?

Suppose A reaches B for 6 and C for 2, and C reaches B for 1. Settling C first improves B's tentative cost to 3. A later heap entry for 6 is now obsolete.

With nonnegative edges, extending a more expensive unfinished route cannot improve a settled distance. That is the assumption behind the [priority queue](/posts/teaching-kids-day-42-introduction-to-heap-and-priority-queue).

Once a distance improves, remember the predecessor that supplied the new cost. In this example, following the recorded links backwards from B gives C and then A. Reversing them recovers the route as well as its price.

If we need distances to everyone, an empty heap is worth checking. A vertex with no recorded distance was never reached. No finite delivery time can then cover the entire network.
