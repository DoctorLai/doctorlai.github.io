---
slug: teaching-kids-day-332-introduction-to-kruskals-minimum-spanning-tree-graph-algorithm
title: "Introduction to Kruskal's Minimum Spanning Tree (Graph Algorithm)"
description: "Kruskal's algorithm chooses inexpensive edges without letting them close a cycle."
date: 2021-11-14
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Kruskal's algorithm, Minimum spanning trees, Union-find]
lesson:
  day: 332
  titleZh: "Kruskal 最小生成树介绍(图算法)"
  seconds: 1211
  youtube: "vQHZ0f0xR7o"
  bilibili: https://www.bilibili.com/video/BV1iP4y157xi/
  xigua: https://www.ixigua.com/7030380563320177160
  helloacm: https://helloacm.com/teaching-kids-programming-introduction-to-kruskals-minimum-spanning-tree-graph-algorithm/
  practice: https://leetcode.com/problems/min-cost-to-connect-all-points/
  related: [333, 269]
---

Kruskal's algorithm chooses inexpensive edges without letting them close a cycle.

Give triangle ABC edge costs 1, 2 and 3 and connect D to C for 5. After taking the two cheapest triangle edges, A, B and C already belong to one component. Skip the third triangle edge and take the link to D.

A disjoint-set structure tells us whether the next edge really [joins two components](/posts/teaching-kids-day-448-tree-detection-algorithm-via-union-find-plus-disjoint-set-determine-a-binary-tree).

The three chosen edges in the example cost 8 altogether. [A tree on four vertices](/posts/teaching-kids-day-446-tree-detection-algorithm-via-breadth-first-search-determine-a-binary-tree) cannot use more than three edges, and the link to D is unavoidable because it is D's only connection.

A triangle with three equal edge costs has three possible minimum trees. Any pair of edges connects the vertices. A test that expects one particular pair would reject two perfectly good answers.
