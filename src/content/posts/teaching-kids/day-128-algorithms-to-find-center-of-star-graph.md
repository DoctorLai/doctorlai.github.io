---
slug: teaching-kids-day-128-algorithms-to-find-center-of-star-graph
title: "Algorithms to Find Center of Star Graph"
description: "Two edges can be enough to identify the centre of a star."
date: 2021-03-27
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Star graphs, Vertex degree, Graph centre]
lesson:
  day: 128
  titleZh: "找星型图中心的算法"
  seconds: 1031
  youtube: "-UC9Cc-VmwA"
  bilibili: https://www.bilibili.com/video/BV1XK411c7i6/
  helloacm: https://helloacm.com/teaching-kids-programming-find-center-of-star-graph/
  leetcode: https://leetcode.com/problems/find-center-of-star-graph/
  related: [273, 618]
---

Two edges can be enough to identify the centre of a star.

In the edges `(4, 2)` and `(7, 4)`, the repeated endpoint is 4. Every pair of distinct edges in a star shares the same centre, so there is no need to build the full [adjacency list](/posts/teaching-kids-day-44-introduction-to-graph-data-structure).

Draw a path of four vertices. Why would examining only its first two edges be misleading without the star guarantee?

The first two edges of a path can share a vertex too. A third edge such as `(7, 9)` breaks the star pattern because it misses 4 entirely.

In a star of six vertices the centre touches five edges and every other vertex touches one. Counting these degrees is a slower way to check the shortcut when we are unsure whether the input really is a star.
