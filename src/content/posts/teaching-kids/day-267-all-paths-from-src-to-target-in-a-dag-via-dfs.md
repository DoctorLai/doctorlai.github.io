---
slug: teaching-kids-day-267-all-paths-from-src-to-target-in-a-dag-via-dfs
title: "All Paths from Src to Target in a DAG via DFS"
description: "Listing every path needs different bookkeeping from checking reachability."
date: 2021-08-24
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Directed acyclic graphs, Depth-first search, Path enumeration]
lesson:
  day: 267
  titleZh: "图: 通过深度优先搜索算法寻找从源到目地的所有路径"
  seconds: 943
  youtube: "8aFHWCd7MCQ"
  bilibili: https://www.bilibili.com/video/BV12P4y1p7bL/
  helloacm: https://helloacm.com/teaching-kids-programming-finding-all-paths-from-source-to-target-in-a-directed-acyclic-graph-dag-using-recursive-depth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/all-paths-from-source-to-target/
  related: [268, 148]
---

Listing every path needs different bookkeeping from checking reachability.

With edges `A → B → D` and `A → C → D`, D belongs to two answers. A global visited set that prevents the second visit would lose a path.

Keep the current path, copy it at the target and [undo the last append on return](/posts/teaching-kids-day-433-finding-all-subsets-via-backtracking-algorithm-recursion-depth-first-search). A directed acyclic graph guarantees that following edges cannot loop forever.

The number of routes can grow quickly even in a small graph. Put two independent forks one after another, with each fork rejoining before the next. There are four complete routes, and adding another fork doubles that count.

If only the **count** of routes matters, we can [reuse the count](/posts/teaching-kids-day-98-introduction-to-dynamic-programming-algorithm) from a shared vertex. Give the destination one empty continuation, then add the children's counts at every earlier vertex.
