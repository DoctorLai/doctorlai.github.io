---
slug: teaching-kids-day-44-introduction-to-graph-data-structure
title: "Introduction to Graph Data Structure"
description: "How many entries should one edge create in a graph?"
date: 2021-01-02
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Adjacency lists, Directed graphs, Undirected graphs]
lesson:
  day: 44
  titleZh: "数据结构之图的简介"
  seconds: 1134
  youtube: "HZUdZ-KObyI"
  bilibili: https://www.bilibili.com/video/BV1z54y1x7FA/
  helloacm: https://helloacm.com/teaching-kids-programming-introduction-to-graph-data-structure/
  practice: https://leetcode.com/problems/find-if-path-exists-in-graph/
  related: [261, 263, 148]
---

How many entries should one edge create in a graph?

For a two-way road between A and B, add B to A's neighbour list and A to B's. A one-way road needs just the first entry. Add an [isolated town](/posts/teaching-kids-day-273-3-graph-algorithms-does-every-vertex-have-at-least-one-edge) C with an empty list so it does not disappear.

Now ask whether B can reach A. The answer changes even though the drawing has the same three vertices.

[Counting the entries](/posts/teaching-kids-day-618-math-proof-of-the-number-of-odd-degree-vertices-in-a-graph-is-even) in the neighbour lists is a quick check on an undirected drawing. Three roads with different endpoints should give six entries, even when several roads meet at the same town.

For a path search, start with the source already marked. If the source and destination are the same isolated vertex, the path has length zero and we have succeeded before examining any edge.
