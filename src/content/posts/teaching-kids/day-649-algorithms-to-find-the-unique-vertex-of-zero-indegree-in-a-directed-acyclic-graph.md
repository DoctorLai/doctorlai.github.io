---
slug: teaching-kids-day-649-algorithms-to-find-the-unique-vertex-of-zero-indegree-in-a-directed-acyclic-graph
title: "Algorithms to Find the Unique Vertex of Zero Indegree in a Directed Acyclic Graph"
description: "What changes when the result table does not compare every pair of teams?"
date: 2023-11-19
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Directed acyclic graphs, Indegree, Unique source]
lesson:
  day: 649
  titleZh: "在有向无环图中查找零入度维一顶点的算法"
  seconds: 1559
  youtube: "GG6h42HDy-U"
  bilibili: https://www.bilibili.com/video/BV1rC4y1F7va/
  xigua: https://www.ixigua.com/7310699121042522624
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-find-the-unique-vertex-of-zero-indegree-in-a-directed-acyclic-graph/
  leetcode: https://leetcode.com/problems/find-champion-ii/
  related: [648, 369]
---

What changes when the result table does not compare every pair of teams?

Suppose A beats C and B also beats C. Neither A nor B has a loss, but there is no unique champion. Adding an A-to-B result removes that ambiguity.

Mark every destination of a victory edge. Return a team only when exactly one vertex remains unmarked, including isolated vertices in the check.

An isolated team has no incoming edges either. If the input contains only a list of played matches, start with the full range of team numbers rather than just the numbers seen in those matches.

In a finite graph with [no directed cycles](/posts/teaching-kids-day-267-all-paths-from-src-to-target-in-a-dag-via-dfs), trace incoming arrows backwards from any team. We must eventually reach an unbeaten team. If there is only one, every such [backwards walk](/posts/teaching-kids-day-148-reverse-a-graph-adjacency-list) ends there.
