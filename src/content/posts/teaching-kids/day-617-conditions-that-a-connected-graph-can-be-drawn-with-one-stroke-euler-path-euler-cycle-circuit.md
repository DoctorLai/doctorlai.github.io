---
slug: teaching-kids-day-617-conditions-that-a-connected-graph-can-be-drawn-with-one-stroke-euler-path-euler-cycle-circuit
title: "Conditions That A Connected Graph Can Be Drawn With One Stroke (Euler Path/Euler Cycle/Circuit)"
description: "When can we draw a connected network without lifting the pencil or repeating an edge?"
date: 2023-07-31
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Eulerian paths, Eulerian circuits, Vertex degree]
lesson:
  day: 617
  titleZh: "连通图形能否一笔画的条件(欧拉路径/欧拉环路)"
  seconds: 1174
  youtube: "nL71ZctuPkQ"
  bilibili: https://www.bilibili.com/video/BV11z4y1p7gZ/
  xigua: https://www.ixigua.com/7263885904714924544
  helloacm: https://helloacm.com/teaching-kids-programming-conditions-that-a-connected-graph-can-be-drawn-with-one-stroke-euler-path-euler-cycle-circuit/
  practice: https://leetcode.com/problems/valid-arrangement-of-pairs/
  related: [618, 273]
---

When can we draw a connected network without lifting the pencil or repeating an edge?

Every arrival at an intermediate vertex needs a matching departure. An open trail can therefore have just two odd-degree vertices, its endpoints. A closed trail requires every degree to be even.

Draw a square and add one diagonal. The two diagonal endpoints now have odd degree. Start at one and see where the trail finishes.

Label the corners A, B, C and D around the square and add diagonal AC. The walk `A → B → C → D → A → C` [uses each edge once](/posts/teaching-kids-day-439-reconstruct-the-flight-itinerary-using-topological-sorting-graph-algorithm-dag). Crossing a vertex more than once is allowed; repeating an edge is not.

In the directed version, entering and leaving an intermediate vertex must use equal numbers of arrows. A different start and finish account for the only two imbalances: one extra departure and one extra arrival.
