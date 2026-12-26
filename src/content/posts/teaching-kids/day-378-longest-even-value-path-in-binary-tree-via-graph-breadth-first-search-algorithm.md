---
slug: teaching-kids-day-378-longest-even-value-path-in-binary-tree-via-graph-breadth-first-search-algorithm
title: "Longest Even Value Path in Binary Tree via Graph Breadth First Search Algorithm"
description: "Removing odd-valued nodes turns a tree into a collection of smaller even trees."
date: 2022-01-06
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Binary trees, Longest path, Breadth-first search]
lesson:
  day: 378
  titleZh: "二叉树中的最长偶数值路径(图论-图算法-广度优先BFS)"
  seconds: 1052
  youtube: "b9gXHnKXN0c"
  bilibili: https://www.bilibili.com/video/BV1R3411Y7w8/
  xigua: https://www.ixigua.com/7050248404525384229
  helloacm: https://helloacm.com/teaching-kids-programming-longest-even-value-path-in-binary-tree-via-graph-breadth-first-search-algorithm/
  practice: https://leetcode.com/problems/tree-diameter/
  related: [377, 329, 381]
---

Removing odd-valued nodes turns a tree into a collection of smaller even trees.

Within each remaining component, start a [breadth-first search](/posts/teaching-kids-day-261-find-if-path-exists-in-graph-by-breadth-first-search-algorithm) anywhere. A furthest vertex gives one end of a [diameter](/posts/teaching-kids-day-379-longest-path-tree-diameter-in-binary-tree-via-recursive-depth-first-search-algorithm). Search from that endpoint to find the other.

The distance counts edges, so add one for a path length measured in vertices. A lone even node contributes one, while an empty forest contributes zero.

Split the path `2–4–7–6–8–10` at the odd value. The two even components have lengths two and three in vertices. A search that starts at 2 and never restarts will overlook the longer one.

Put three even leaves around an even centre. The component contains four vertices, but a simple path can use only three of them. Visiting all three leaves would require returning to the centre.
