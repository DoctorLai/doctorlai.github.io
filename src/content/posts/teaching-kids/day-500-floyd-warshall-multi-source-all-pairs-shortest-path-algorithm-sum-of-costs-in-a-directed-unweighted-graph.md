---
slug: teaching-kids-day-500-floyd-warshall-multi-source-all-pairs-shortest-path-algorithm-sum-of-costs-in-a-directed-unweighted-graph
title: "Floyd Warshall Multi-source/All Pairs Shortest Path Algorithm (Sum of Costs in a Directed Unweighted Graph)"
description: "When many shipments share the same network, it can be worth computing all route costs first."
date: 2022-07-17
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Floyd-Warshall, All-pairs shortest paths, Directed graphs]
lesson:
  day: 500
  titleZh: "Floyd Warshall 多源/所有顶点对最短路径算法(有向未加权图中的成本总和)"
  seconds: 979
  youtube: "ryC0L2Vbru8"
  bilibili: https://www.bilibili.com/video/BV1KY4y1E7Em
  xigua: https://www.ixigua.com/7122234097732321806
  helloacm: https://helloacm.com/teaching-kids-programming-floyd-warshal-multi-source-all-pairs-shortest-path-algorithm-sum-of-costs-in-a-directed-unweighted-graph/
  practice: https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/
  related: [270, 501, 508]
---

When many shipments share the same network, it can be worth computing all route costs first.

Set each port's distance to itself to zero and each direct voyage to one. For every intermediate port, test whether going through it shortens the current distance between each ordered pair.

A route `A → B → C` costs two, but [the return journey might not exist](/posts/teaching-kids-day-488-recursive-depth-first-search-graph-algorithm-to-determine-a-strongly-connected-component). Preserve direction when adding the requested shipping costs.

A shipment from a port to itself costs zero voyages. Initialising the diagonal incorrectly can charge it for going around a cycle. Also check that an unreachable destination is handled before summing the costs.

For the city exercise, count other cities whose distance is at most the threshold. Skip the diagonal entry: a city can reach itself for free, but it is not its own neighbour.
