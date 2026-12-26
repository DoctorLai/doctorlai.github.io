---
slug: teaching-kids-day-601-breadth-first-search-algorithm-to-compute-the-maximum-number-of-connected-components-in-a-directed-graph-detonate-the-maximum-bombs
title: "Breadth First Search Algorithm to Compute the Maximum Number of Connected Components in a Directed Graph (Detonate the Maximum Bombs)"
description: "How many vertices can one starting point reach if connections have a direction?"
date: 2023-06-05
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Directed graphs, Reachability, Breadth-first search]
lesson:
  day: 601
  titleZh: "有向图中连通分量的最大数量(引爆最多炸弹)-广度优先搜索算法"
  seconds: 630
  youtube: "thmX4n7HoH0"
  bilibili: https://www.bilibili.com/video/BV1Aj411X7VJ/
  xigua: https://www.ixigua.com/7243501645277954575
  helloacm: https://helloacm.com/teaching-kids-programming-breadth-first-search-algorithm-to-compute-the-maximum-number-of-connected-components-in-a-directed-graph-detonate-the-maximum-bombs/
  leetcode: https://leetcode.com/problems/detonate-the-maximum-bombs/
  related: [600]
---

How many vertices can one starting point reach if connections have a direction?

Consider the arrows `A → B`, `A → C`, `B → D` and `C → D`. A queue starting at A reaches B and C together. Both lead to D, but [marking on insertion](/posts/teaching-kids-day-261-find-if-path-exists-in-graph-by-breadth-first-search-algorithm) counts D just once.

Repeat from each vertex and compare the totals. This measures the largest reachable set, not the number of separate components.

Try starting the queue at B instead. It sees D but cannot travel backwards to A, so this time the count is two. Treating the arrows as [two-way connections](/posts/teaching-kids-day-44-introduction-to-graph-data-structure) would incorrectly give four from either start.

One starting point gives a useful lower bound on the best count. If a search reaches every vertex, there is no point starting another one. Otherwise clear the visited marks before trying a different start.
