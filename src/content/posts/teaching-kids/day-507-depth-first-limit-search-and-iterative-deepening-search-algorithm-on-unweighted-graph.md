---
slug: teaching-kids-day-507-depth-first-limit-search-and-iterative-deepening-search-algorithm-on-unweighted-graph
title: "Depth First/Limit Search and Iterative Deepening Search Algorithm on Unweighted Graph"
description: "A depth limit can make a depth-first search answer a shortest-path question."
date: 2022-08-05
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Depth-limited search, Iterative deepening, Shortest paths]
lesson:
  day: 507
  titleZh: "未加权图上的深度优先/极限搜索和迭代深化搜索算法"
  seconds: 730
  youtube: "L6jQIiqV3b0"
  bilibili: https://www.bilibili.com/video/BV1Be4y1D7PD/
  xigua: https://www.ixigua.com/7128833269507817998
  helloacm: https://helloacm.com/teaching-kids-programming-depth-first-limit-search-and-iterative-deepening-search-algorithm-on-unweighted-graph/
  practice: https://leetcode.com/problems/word-ladder/
  related: [364, 537, 543]
---

A depth limit can make a depth-first search answer a shortest-path question.

Try reaching D from A with limits zero, one and two. If the route `A → C → D` first succeeds at two edges, the failed shallower searches prove there is no shorter route.

Track the current path to avoid cycles. Reaching a vertex with more depth remaining can make it worth exploring again.

Consider a target three edges from the start. A limit of two should fail even when the search sees the target as a neighbour of the last permitted vertex. Test the limit against the number of edges actually travelled.

A vertex reached in one step has more search budget left than the same vertex reached in three. A [simple visited flag](/posts/teaching-kids-day-542-nearest-exit-from-entrance-in-maze-via-recursive-depth-first-search-algorithm-dfs) can wrongly discard the shorter arrival. Record the best remaining budget or limit the mark to the current path.
