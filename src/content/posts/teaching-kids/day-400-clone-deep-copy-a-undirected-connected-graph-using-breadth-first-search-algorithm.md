---
slug: teaching-kids-day-400-clone-deep-copy-a-undirected-connected-graph-using-breadth-first-search-algorithm
title: "Clone (Deep Copy) a Undirected Connected Graph using Breadth First Search Algorithm"
description: "A queue can separate creating a vertex from filling in its outgoing links."
date: 2022-02-05
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Graph cloning, Breadth-first search, Queues]
lesson:
  day: 400
  titleZh: "广度优先搜索算法(BFS)克隆(深度拷贝)无向联结图"
  seconds: 871
  youtube: "MZGFLMxOsiQ"
  bilibili: https://www.bilibili.com/video/BV1R3411E7R1/
  xigua: https://www.ixigua.com/7061334663981171230
  helloacm: https://helloacm.com/teaching-kids-programming-clone-deep-copy-a-undirected-connected-graph-using-breadth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/clone-graph/
  related: [399]
---

A queue can separate creating a vertex from filling in its outgoing links.

Create a copy of the starting vertex and queue the original. On removal, create and queue each unseen neighbour, then append the corresponding copied neighbour to the copied vertex.

In a triangle, two paths reach the same third vertex. They must refer to one clone rather than creating two vertices with identical labels.

A useful check for a copied triangle is to walk from the first vertex around all three edges. We should return to the very same copied vertex, not a fourth object with the same label.

The original graph and its copy should have disjoint sets of nodes. Change one [neighbour list](/posts/teaching-kids-day-44-introduction-to-graph-data-structure) in the copy, then count the original edges again. A change there would reveal a [list shared between the two graphs](/posts/teaching-kids-day-429-pass-by-values-references-or-object-references-in-python).
