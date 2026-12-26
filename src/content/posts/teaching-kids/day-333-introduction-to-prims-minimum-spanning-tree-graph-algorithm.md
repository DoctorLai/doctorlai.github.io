---
slug: teaching-kids-day-333-introduction-to-prims-minimum-spanning-tree-graph-algorithm
title: "Introduction to Prim's Minimum Spanning Tree (Graph Algorithm)"
description: "Prim's algorithm grows one connected tree from a starting vertex."
date: 2021-11-15
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Prim's algorithm, Minimum spanning trees, Greedy algorithms]
lesson:
  day: 333
  titleZh: "Prim's 最小生成树介绍(图算法)"
  seconds: 1544
  youtube: "RubrG-h6Hqw"
  bilibili: https://www.bilibili.com/video/BV1hq4y1u7fb/
  xigua: https://www.ixigua.com/7030906742120645151
  helloacm: https://helloacm.com/teaching-kids-programming-introduction-to-prims-minimum-spanning-tree-graph-algorithm/
  practice: https://leetcode.com/problems/min-cost-to-connect-all-points/
  related: [332, 42]
---

Prim's algorithm grows one connected tree from a starting vertex.

From A, suppose the edges to B and C cost 4 and 7. Take B for 4. If B reaches C for 1, the best way to add C has now changed.

Keep crossing edges in a min-heap and discard a candidate whose far endpoint has already joined the tree. The priority is the edge cost, not the full distance from A.

A [shortest-path calculation](/posts/teaching-kids-day-505-introduction-to-dijkstra-single-source-shortest-path-graph-algorithm) on the same triangle would assign C a distance of 5 from A through B. Prim's candidate edge for C costs just 1. The two algorithms can use a similar heap while giving the numbers in it different meanings.

Start the algorithm at a different vertex and record the chosen edges. Their order can change. On a connected graph the final cost must agree with the cost found by sorting all edges and applying Kruskal's rule.
