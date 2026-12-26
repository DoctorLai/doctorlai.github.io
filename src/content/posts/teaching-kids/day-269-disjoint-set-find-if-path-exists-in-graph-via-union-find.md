---
slug: teaching-kids-day-269-disjoint-set-find-if-path-exists-in-graph-via-union-find
title: "Disjoint Set: Find if Path Exists in Graph via Union Find"
description: "When many reachability questions share the same undirected graph, we can group connected vertices once."
date: 2021-08-26
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Union-find, Connected components, Reachability]
lesson:
  day: 269
  titleZh: "并查集: 图中两个顶点的连通性"
  seconds: 2281
  youtube: "58nnnUT0m48"
  bilibili: https://www.bilibili.com/video/BV13L411b7jC/
  helloacm: https://helloacm.com/teaching-kids-programming-disjoint-set-find-if-path-exists-in-graph-via-union-find-algorithm/
  practice: https://leetcode.com/problems/find-if-path-exists-in-graph/
  related: [261, 263, 672]
---

When many reachability questions share the same undirected graph, we can group connected vertices once.

Join 0 with 1 and 2 with 3. Their representatives differ until we process the edge from 1 to 2. Afterwards 0 and 3 belong to the same set.

Path compression shortens future lookups. Notice that these sets tell us whether a route exists, not which edges form it.

A [redundant edge](/posts/teaching-kids-day-448-tree-detection-algorithm-via-union-find-plus-disjoint-set-determine-a-binary-tree) provides a useful test of the union operation. If both endpoints already have the same representative, joining them again should leave the number and [size of the components](/posts/teaching-kids-day-496-count-unreachable-pairs-of-nodes-in-an-undirected-graph-union-find-and-disjoint-set-algorithm) unchanged.

The links in a disjoint-set forest record groups, not routes on the original map. Two towns may have the same representative without a direct road between them. Use the original edges if the answer must list the journey.
