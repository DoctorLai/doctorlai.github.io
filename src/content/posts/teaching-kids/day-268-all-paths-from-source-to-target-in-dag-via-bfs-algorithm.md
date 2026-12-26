---
slug: teaching-kids-day-268-all-paths-from-source-to-target-in-dag-via-bfs-algorithm
title: "All Paths from Source to Target in DAG via BFS Algorithm"
description: "What goes into the queue when we want all paths, not just the next vertex?"
date: 2021-08-25
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Directed acyclic graphs, Breadth-first search, Path enumeration]
lesson:
  day: 268
  titleZh: "图: 通过广度优先搜索算法寻找从源到目地的所有路径"
  seconds: 1243
  youtube: "eM1XlyFITLY"
  bilibili: https://www.bilibili.com/video/BV1T3411B7eL/
  helloacm: https://helloacm.com/teaching-kids-programming-finding-all-paths-from-source-to-target-in-a-directed-acyclic-graph-dag-using-breadth-first-search-algorithm/
  practice: https://leetcode.com/problems/all-paths-from-source-to-target/
  related: [267, 261]
---

What goes into the queue when we want all paths, not just the next vertex?

Start with the path `[A]`. If A has edges to B and C, enqueue `[A, B]` and `[A, C]`. Each can later produce a separate route to D.

[Queue entries](/posts/teaching-kids-day-5-introduction-to-queue-data-structure-and-examples) now include their histories. This makes the output easy to collect, but a branching graph can produce many more paths than vertices.

Each queue entry needs its own path. In Python, `path + [neighbour]` creates a fresh list; [appending to the same list](/posts/teaching-kids-day-429-pass-by-values-references-or-object-references-in-python) in two branches would let one route change the other.

Give A a direct edge to D and another route through B. The queue finds `A → D` first. We still have to process the entry for B to report the longer route.
