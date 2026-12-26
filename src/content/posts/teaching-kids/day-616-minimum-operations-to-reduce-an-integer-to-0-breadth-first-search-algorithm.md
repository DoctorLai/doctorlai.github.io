---
slug: teaching-kids-day-616-minimum-operations-to-reduce-an-integer-to-0-breadth-first-search-algorithm
title: "Minimum Operations to Reduce an Integer to 0 (Breadth First Search Algorithm)"
description: "An operation-count problem becomes a shortest-path problem when every move has equal cost."
date: 2023-07-28
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Powers of two, Breadth-first search, Shortest paths]
lesson:
  day: 616
  titleZh: "将整数减至0的最少操作(广度优先搜索算法)"
  seconds: 1279
  youtube: "DrB2FPQb9E0"
  bilibili: https://www.bilibili.com/video/BV1o8411d7k9/
  xigua: https://www.ixigua.com/7263174380643942968
  helloacm: https://helloacm.com/teaching-kids-programming-minimum-operations-to-reduce-an-integer-to-0-using-breadth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/minimum-operations-to-reduce-an-integer-to-0/
  related: [614, 612, 613]
---

An operation-count problem becomes a shortest-path problem when every move has equal cost.

From 7, neighbours include 6, 8, 5 and 3. The queue reaches 8 in one step and zero from 8 in another. No single power of two equals 7, so two steps are optimal.

Mark previously seen integers. For a classroom search on small inputs, set a finite range and compare the result with the [bit-based method](/posts/teaching-kids-day-615-minimum-operations-to-reduce-an-integer-to-0-greedy-based-on-binary-bits).

Make the [search layers](/posts/teaching-kids-day-261-find-if-path-exists-in-graph-by-breadth-first-search-algorithm) visible by writing down the newly reached numbers after each round. If the range is capped at 7 for the example, the useful neighbour 8 vanishes. This explains why an upper bound equal to the start can give the wrong answer.

For 9, one route visits 8 and another visits 1 before reaching zero. A visited set lets the queue keep just the first arrival at zero. Both routes have the same length, so neither improves the distance.
