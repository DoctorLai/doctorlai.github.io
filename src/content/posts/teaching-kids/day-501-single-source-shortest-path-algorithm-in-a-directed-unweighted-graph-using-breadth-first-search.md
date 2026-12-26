---
slug: teaching-kids-day-501-single-source-shortest-path-algorithm-in-a-directed-unweighted-graph-using-breadth-first-search
title: "Single Source Shortest Path Algorithm in a Directed Unweighted Graph using Breadth First Search"
description: "Shipments from the same port can share a single breadth-first search."
date: 2022-07-18
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Breadth-first search, Single-source shortest paths, Directed graphs]
lesson:
  day: 501
  titleZh: "单源最短路径SSSP广度优先搜索BFS算法(有向未加权图成本总和)"
  seconds: 591
  youtube: "N8gNZD_lugc"
  bilibili: https://www.bilibili.com/video/BV1SW4y127YT/
  xigua: https://www.ixigua.com/7123978282294313508
  helloacm: https://helloacm.com/teaching-kids-programming-single-source-shortest-path-algorithm-in-a-directed-unweighted-graph-using-breadth-first-search/
  practice: https://leetcode.com/problems/word-ladder/
  related: [364, 500, 507]
---

Shipments from the same port can share a single breadth-first search.

Suppose A ships to both C and D through B. Starting at A discovers B after one voyage and both destinations after two. Those distances answer both requests.

Group requests by starting port, run one search per distinct source and look up the destination distances. Do not reuse A's distances for a shipment that starts at C.

Suppose ten shipments leave A and one leaves B. Only two distance tables are needed, even if all eleven destinations are different. Repeating the same request may add to the bill, but it should not require another search.

A [word ladder](/posts/teaching-kids-day-535-minimum-genetic-mutation-via-breadth-first-search-algorithm) can be read as an unweighted graph. All words one letter away belong in the [first layer](/posts/teaching-kids-day-261-find-if-path-exists-in-graph-by-breadth-first-search-algorithm). There is no need to compare longer routes to a word once that layer has reached it.
