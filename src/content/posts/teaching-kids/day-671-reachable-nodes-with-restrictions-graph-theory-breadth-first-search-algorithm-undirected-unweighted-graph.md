---
slug: teaching-kids-day-671-reachable-nodes-with-restrictions-graph-theory-breadth-first-search-algorithm-undirected-unweighted-graph
title: "Reachable Nodes With Restrictions (Graph Theory, Breadth First Search Algorithm, Undirected/Unweighted Graph)"
description: "What happens to the breadth-first layers when we close part of a network?"
date: 2024-03-08
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Reachability, Breadth-first search, Restricted vertices]
lesson:
  day: 671
  titleZh: "图论: 有限制的访问节点数(广度优先搜索算法/无向/无权图)"
  seconds: 697
  youtube: "Xqy0zUIserA"
  bilibili: https://www.bilibili.com/video/BV1ar42187V5/
  xigua: https://www.ixigua.com/7349481317198725695
  helloacm: https://helloacm.com/teaching-kids-programming-reachable-nodes-with-restrictions-graph-theory-breadth-first-search-algorithm-undirected-unweighted-graph/
  leetcode: https://leetcode.com/problems/reachable-nodes-with-restrictions/
  related: [672, 670, 673]
---

What happens to the breadth-first layers when we close part of a network?

Start at 0 with neighbours 1, 2 and 3. If 2 is restricted, only 1 and 3 should enter the next layer. Rejecting 2 at the queue boundary also prevents visiting its descendants through it.

Count the starting vertex as well. Try restricting every neighbour of 0: the answer should still be one.

Put the blocked vertices into the [exclusion set](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) before exploring. If that set also records visits, do not return its size directly: it includes blocked vertices that the queue never reached.

The first [queue entry](/posts/teaching-kids-day-5-introduction-to-queue-data-structure-and-examples) counts too. If every neighbour of 0 is blocked, the search removes just that one entry and finishes. The reachable count is one even though no edge was crossed.
