---
slug: teaching-kids-day-448-tree-detection-algorithm-via-union-find-plus-disjoint-set-determine-a-binary-tree
title: "Tree Detection Algorithm via Union Find + Disjoint Set (Determine a Binary Tree)"
description: "Adding one edge at a time gives a different test for a tree."
date: 2022-04-16
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Tree detection, Union-find, Cycle detection]
lesson:
  day: 448
  titleZh: "二叉树检测算法(并查集)"
  seconds: 1219
  youtube: "EQ8cg1o8Ctk"
  bilibili: https://www.bilibili.com/video/BV1tA4y1Q7cL/
  xigua: https://www.ixigua.com/7087637119144821278
  helloacm: https://helloacm.com/teaching-kids-programming-tree-detection-via-union-find-disjoint-set-determine-a-binary-tree/
  leetcode: https://leetcode.com/problems/graph-valid-tree/
  related: [446, 447]
---

Adding one edge at a time gives a different test for a tree.

Start with each vertex in its own set. Join the endpoints of each edge. If they already have [the same representative](/posts/teaching-kids-day-269-disjoint-set-find-if-path-exists-in-graph-via-union-find), the new edge [closes a cycle](/posts/teaching-kids-day-332-introduction-to-kruskals-minimum-spanning-tree-graph-algorithm).

For four vertices, three successful joins leave one component. With fewer successful joins the graph is disconnected, even if no cycle was found.

A useful way to track progress is to count components rather than edges. Begin at the number of vertices and subtract one for every successful join. A final count of one confirms connectivity; a failed join flags a cycle.

The edge order need not matter. In a triangle any two edges join the three vertices successfully. Whichever edge comes last connects two vertices already in the same component and exposes the cycle.
