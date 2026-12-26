---
slug: teaching-kids-day-670-reachable-nodes-with-restrictions-graph-theory-recursive-depth-first-search-algorithm-undirected-unweighted-graph
title: "Reachable Nodes With Restrictions (Graph Theory, Recursive Depth First Search Algorithm, Undirected/Unweighted Graph)"
description: "A restricted vertex can hide a whole branch of a tree."
date: 2024-03-03
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Reachability, Depth-first search, Recursion]
lesson:
  day: 670
  titleZh: "图论: 有限制的访问节点数(递归深度优先搜索算法/无向/无权图)"
  seconds: 610
  youtube: "M2IGw2zOlBw"
  bilibili: https://www.bilibili.com/video/BV1Em411o7yp/
  xigua: https://www.ixigua.com/7346249750284337705
  helloacm: https://helloacm.com/teaching-kids-programming-reachable-nodes-with-restrictions-graph-theory-depth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/reachable-nodes-with-restrictions/
  related: [673, 671, 672]
---

A restricted vertex can hide a whole branch of a tree.

Suppose 0 connects to 1 and 2, while 1 connects to 3. If 1 is restricted, a recursive search from 0 can reach only 0 and 2. There is no alternate path to 3.

Check the restriction before counting a node. Passing the parent down the [recursion](/posts/teaching-kids-day-1-recursion-in-five-minutes) avoids immediately walking backwards along an undirected edge.

The same reasoning works for a forest if we only want the component containing the starting vertex. On a [graph with cycles](/posts/teaching-kids-day-447-tree-detection-via-depth-first-search-algorithm-determine-a-binary-tree-via-recursion), remembering only the parent is no longer enough. A path could return through a different neighbour.

Blocking a leaf removes just that leaf. Blocking its parent can also cut off every other child of that parent. Comparing the two counts shows why simply subtracting the number of restricted vertices fails.
