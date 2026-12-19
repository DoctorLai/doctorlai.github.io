---
slug: teaching-kids-day-261-find-if-path-exists-in-graph-by-breadth-first-search-algorithm
title: "Find if Path Exists in Graph by Breadth First Search Algorithm"
description: "Breadth-first search discovers which vertices are reachable one edge at a time."
date: 2021-08-18
tags: [Teaching Kids Programming, Graphs]
lesson:
  day: 261
  titleZh: "图: 通过广度优先搜索算法查找两个顶点是否存在路径"
  seconds: 920
  youtube: "XtkF2q77XD0"
  bilibili: https://www.bilibili.com/video/BV1x341167DF/
  helloacm: https://helloacm.com/teaching-kids-programming-find-if-path-exists-in-graph-via-breadth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/find-if-path-exists-in-graph/
---

Breadth-first search discovers which vertices are reachable one edge at a time.

Give 0 neighbours 1 and 2, and connect 2 to 3. The first queue batch finds 1 and 2; the next discovers 3. A disconnected vertex 4 never enters the queue.

Mark vertices when enqueuing them. For an undirected graph, adding both directions of every edge is essential.
