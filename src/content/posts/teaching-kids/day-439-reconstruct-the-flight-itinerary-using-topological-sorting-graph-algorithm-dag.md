---
slug: teaching-kids-day-439-reconstruct-the-flight-itinerary-using-topological-sorting-graph-algorithm-dag
title: "Reconstruct the Flight Itinerary using Topological Sorting Graph Algorithm (DAG)"
description: "A shuffled itinerary can be reconstructed from the order constraints on its flights."
date: 2022-04-05
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Topological sorting, Directed acyclic graphs, Itinerary reconstruction]
lesson:
  day: 439
  titleZh: "使用拓扑排序图论算法 (DAG) 重建飞行路线"
  seconds: 1012
  youtube: "iUjs4KvXZIU"
  bilibili: https://www.bilibili.com/video/BV1tY4y1H7W4/
  xigua: https://www.ixigua.com/7083251769861472804
  helloacm: https://helloacm.com/teaching-kids-programming-reconstruct-the-flight-itinerary-using-topological-sorting-graph-algorithm-dag/
  practice: https://leetcode.com/problems/reconstruct-itinerary/
  related: [370, 369, 308]
---

A shuffled itinerary can be reconstructed from the order constraints on its flights.

Given `B → C`, `A → B` and `C → D`, only A has no arriving flight. Follow departures from A to recover the order A, B, C, D.

The no-repeat assumption makes this a chain. If airports can be revisited, an ordering of vertices alone may not account for every ticket.

In a valid chain the departure airport that [never occurs as a destination](/posts/teaching-kids-day-649-algorithms-to-find-the-unique-vertex-of-zero-indegree-in-a-directed-acyclic-graph) is unique. If that set is empty, the flights could form a cycle. Following the next flight without checking for repeated airports could then go on forever.

Compare `A → B`, `B → A` and `A → C`. The route A, B, A, C [uses every ticket once](/posts/teaching-kids-day-617-conditions-that-a-connected-graph-can-be-drawn-with-one-stroke-euler-path-euler-cycle-circuit), even though A appears twice. The linked problem needs us to track tickets individually.
