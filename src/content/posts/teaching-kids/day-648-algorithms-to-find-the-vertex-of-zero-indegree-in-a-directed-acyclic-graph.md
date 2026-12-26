---
slug: teaching-kids-day-648-algorithms-to-find-the-vertex-of-zero-indegree-in-a-directed-acyclic-graph
title: "Algorithms to Find the Vertex of Zero Indegree in a Directed Acyclic Graph"
description: "In a complete set of match results, which team has no incoming defeat?"
date: 2023-11-17
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Directed acyclic graphs, Indegree, Adjacency matrices]
lesson:
  day: 648
  titleZh: "在有向无环图中查找零入度顶点的算法"
  seconds: 1788
  youtube: "ou12Zt3zD7g"
  bilibili: https://www.bilibili.com/video/BV1jQ4y1V7tV/
  xigua: https://www.ixigua.com/7309632206757069348
  helloacm: https://helloacm.com/teaching-kids-programming-find-the-vertex-of-zero-indegree-in-a-directed-acyclic-graph/
  leetcode: https://leetcode.com/problems/find-champion-i/
  related: [649, 369]
---

In a complete set of match results, which team has no incoming defeat?

Draw an arrow from each winner to the team it beat. If A beats B and C and B beats C, only A has indegree zero. In the results matrix this corresponds to checking each candidate's column.

Ignore the [diagonal](/posts/teaching-kids-day-246-square-matrix-diagonal-sum). A team's entry against itself is not a victory or a loss.

In a complete table, two distinct teams cannot both be unbeaten because their own match gives one of them a defeat. That is the part of the argument that fails when the schedule is incomplete.

To find a candidate in a complete table, compare two teams and discard the loser. After `n - 1` comparisons [only one team remains](/posts/teaching-kids-day-546-how-many-games-are-played-in-world-cup-combinatorics-and-permutations-math). A final scan of its results checks that it really is unbeaten.
