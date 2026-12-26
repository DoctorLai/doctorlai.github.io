---
slug: teaching-kids-day-488-recursive-depth-first-search-graph-algorithm-to-determine-a-strongly-connected-component
title: "Recursive Depth First Search Graph Algorithm to Determine a Strongly Connected Component"
description: "If one city can reach every other city, can everybody get back?"
date: 2022-06-18
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Strong connectivity, Depth-first search, Graph reversal]
lesson:
  day: 488
  titleZh: "确定强连通分量的递归深度优先搜索图算法"
  seconds: 1036
  youtube: "cT-07TD4Fe8"
  bilibili: https://www.bilibili.com/video/BV13a411x7Go/
  xigua: https://www.ixigua.com/7110990505101656612
  helloacm: https://helloacm.com/teaching-kids-programming-recursive-depth-first-search-graph-algorithm-to-determine-a-strongly-connected-component/
  practice: https://leetcode.com/problems/course-schedule-iv/
  related: [600, 263]
---

If one city can reach every other city, can everybody get back?

For the [directed edges](/posts/teaching-kids-day-44-introduction-to-graph-data-structure) `A → B → C`, starting at A visits everything but C cannot return. [Reverse every road](/posts/teaching-kids-day-148-reverse-a-graph-adjacency-list) and search again from A. This time only A is reachable.

If both searches cover all cities, every city can reach A and A can reach every city. Joining those routes proves strong connectivity.

Add a single road from C to A in the example. Both searches now reach every vertex. The return route from C to B goes through A, which shows why a direct road between every pair is unnecessary.

Pick a single town as a meeting place. If every town can get there and it can reach every town, a trip from X to Y can always go through the meeting place. That explains why two searches are enough.
