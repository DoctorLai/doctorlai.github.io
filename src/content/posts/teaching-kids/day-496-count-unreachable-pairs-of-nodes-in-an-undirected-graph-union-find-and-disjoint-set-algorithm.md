---
slug: teaching-kids-day-496-count-unreachable-pairs-of-nodes-in-an-undirected-graph-union-find-and-disjoint-set-algorithm
title: "Count Unreachable Pairs of Nodes in an Undirected Graph (Union Find and Disjoint Set Algorithm)"
description: "What happens to the unreachable-pair count when an edge joins two components?"
date: 2022-07-06
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Connected components, Union-find, Pair counting]
lesson:
  day: 496
  titleZh: "计算无向图中不可到达的顶点对(并查集Union Find算法)"
  seconds: 1609
  youtube: "noDA1FEBzCo"
  bilibili: https://www.bilibili.com/video/BV12v4y1T75F/
  xigua: https://www.ixigua.com/7117754894504690183
  helloacm: https://helloacm.com/teaching-kids-programming-count-unreachable-pairs-of-nodes-in-an-undirected-graph-union-find-and-disjoint-set-algorithm/
  leetcode: https://leetcode.com/problems/count-unreachable-pairs-of-nodes-in-an-undirected-graph/
  related: [494, 495, 269]
---

What happens to the unreachable-pair count when an edge joins two components?

With five isolated vertices [all ten unordered pairs](/posts/teaching-kids-day-519-three-algorithms-to-compute-the-combination-number-recursion-dynamic-programming-math) are unreachable. Connecting components of sizes two and three makes six previously separated pairs reachable at once.

A disjoint set keeps the component sizes at their representatives. Subtract their product only when a union succeeds. An [edge inside an existing component](/posts/teaching-kids-day-448-tree-detection-algorithm-via-union-find-plus-disjoint-set-determine-a-binary-tree) changes nothing.

Suppose a graph has a triangle and an isolated vertex. Only two of the three triangle edges merge distinct components. Subtracting a product for the final edge too would count the same reachable pairs a second time.

A single new edge can change the answer by far more than one. Joining two groups of a hundred vertices removes 10,000 unreachable pairs. The two group sizes tell us the change before we alter either representative.
