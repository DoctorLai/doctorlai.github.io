---
slug: teaching-kids-day-369-minimum-starting-nodes-to-visit-graph-topological-sort-indegree
title: "Minimum Starting Nodes to Visit Graph (Topological Sort, Indegree)"
description: "Which vertices in a directed acyclic graph must be starting points?"
date: 2021-12-23
tags: [Teaching Kids Programming, Graphs]
lesson:
  day: 369
  titleZh: "访问图的最少起始节点(拓扑排序、入度)"
  seconds: 677
  youtube: "J7fLSGFFfkM"
  bilibili: https://www.bilibili.com/video/BV1KM4y1w7iB/
  xigua: https://www.ixigua.com/7044976657282630152
  helloacm: https://helloacm.com/teaching-kids-programming-minimum-starting-nodes-to-visit-graph-topological-sort-indegree/
  practice: https://leetcode.com/problems/minimum-number-of-vertices-to-reach-all-nodes/
---

Which vertices in a directed acyclic graph must be starting points?

With arrows `A → C`, `B → C` and `C → D`, neither A nor B has an incoming edge. No other starting point can reach them, so both are required.

Every other vertex can be traced backwards to such a source because the graph has no cycles. Count incoming edges to find the complete answer.
