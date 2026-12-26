---
slug: teaching-kids-day-270-finding-the-network-delay-time-via-floyd-warshall-algorithm-graph-multi-source-shortest-path
title: "Finding the Network Delay Time via Floyd-Warshall Algorithm (Graph: Multi-source Shortest Path)"
description: "A slower direct connection can lose to two faster hops."
date: 2021-08-28
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Floyd-Warshall, All-pairs shortest paths, Network delay]
lesson:
  day: 270
  titleZh: "通过佛洛依德 Floyd-Warshall 最短路径算法计算网络延迟时间(图论: 多源最短路径算法)"
  seconds: 1456
  youtube: "p-IGg6ISJfg"
  bilibili: https://www.bilibili.com/video/BV1Eh411W79e/
  helloacm: https://helloacm.com/teaching-kids-programming-finding-the-network-delay-time-via-floyd-warshall-shortest-path-algorithm/
  leetcode: https://leetcode.com/problems/network-delay-time/
  related: [500, 505, 387]
---

A slower direct connection can lose to two faster hops.

Suppose A reaches C in 10, A reaches B in 2 and B reaches C in 3. Allowing B as an intermediate improves the A-to-C distance to 5.

Floyd–Warshall tries each intermediate in turn for every pair. For one sender, take the largest finite shortest arrival time only if [every destination is reachable](/posts/teaching-kids-day-261-find-if-path-exists-in-graph-by-breadth-first-search-algorithm).

Keep the intermediate vertex in the outermost loop. After each round every distance may use that vertex as well as the ones from earlier rounds, which is how two short routes can eventually combine into a longer route with a lower total cost.

Read the row for the sender after computing the distances. If the other entries are 2 and 5, the last message arrives at time 5. Adding the two times would wrongly assume the deliveries happen one after another.
