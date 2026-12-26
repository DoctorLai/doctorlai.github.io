---
slug: teaching-kids-day-364-graph-shortest-path-algorithms-by-iterative-deepening-search-ids-depth-first-search-dfs-or-breadth-first-search-bfs-on-undirected-graphs
title: "Graph Shortest Path Algorithms by Iterative Deepening Search (IDS), Depth First Search (DFS) or Breadth First Search (BFS) on Undirected Graphs"
description: "The first path found by depth-first search need not be the shortest."
date: 2021-12-18
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Shortest paths, Iterative deepening, Breadth-first search]
lesson:
  day: 364
  titleZh: "无向图上的迭代深化搜索 (IDS)、深度优先搜索 (DFS) 或广度优先搜索 (BFS) 的最短路径算法"
  seconds: 1648
  youtube: "lh5j8lXNv4o"
  bilibili: https://www.bilibili.com/video/BV1ab4y1q7QF/
  xigua: https://www.ixigua.com/7043160660171031054
  helloacm: https://helloacm.com/teaching-kids-programming-shortest-path-algorithms-by-iterative-deepening-search-ids-depth-first-search-dfs-or-breadth-first-search-bfs-on-undirected-graphs/
  practice: https://leetcode.com/problems/word-ladder/
  related: [507, 501, 543]
---

The first path found by depth-first search need not be the shortest.

Imagine a long chain from A to D and a shortcut `A → X → D`. An unlucky depth-first walk follows the chain first. [Breadth-first search](/posts/teaching-kids-day-261-find-if-path-exists-in-graph-by-breadth-first-search-algorithm) finds the shortcut at depth two.

Iterative deepening tries depth limits zero, one, two and so on. It repeats some visits in exchange for keeping a much smaller frontier.

Count the work near the starting point. Iterative deepening revisits its immediate neighbours at every new limit, while a breadth-first queue can remember them all after the first round. The difference is most visible on a wide graph.

In a [word ladder](/posts/teaching-kids-day-535-minimum-genetic-mutation-via-breadth-first-search-algorithm) each edge changes one letter. The route `hit → hot → dot` uses two edges but contains three words. Check which unit the exercise expects before returning a search depth.
