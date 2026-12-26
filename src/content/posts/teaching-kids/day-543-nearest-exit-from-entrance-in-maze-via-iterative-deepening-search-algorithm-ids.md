---
slug: teaching-kids-day-543-nearest-exit-from-entrance-in-maze-via-iterative-deepening-search-algorithm-ids
title: "Nearest Exit from Entrance in Maze via Iterative Deepening Search Algorithm (IDS)"
description: "How can we find the nearest exit while exploring only a limited depth at a time?"
date: 2022-12-03
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Mazes, Iterative deepening, Shortest paths]
lesson:
  day: 543
  titleZh: "迭代加深搜索算法(IDS)找迷宫最近的出口"
  seconds: 957
  youtube: "JmtZdwv-Oe8"
  bilibili: https://www.bilibili.com/video/BV1a14y1K77j/
  xigua: https://www.ixigua.com/7174788238082015802
  helloacm: https://helloacm.com/teaching-kids-programming-nearest-exit-from-entrance-in-maze-via-iterative-deepening-search-algorithm-ids/
  leetcode: https://leetcode.com/problems/nearest-exit-from-entrance-in-maze/
  related: [542, 540, 159]
---

How can we find the nearest exit while exploring only a limited depth at a time?

Try all paths of at most one move, then two, then three. If the first successful limit is three, the shallower failures prove that no closer exit exists.

Avoid revisiting a cell on the same path. A maze with no exit also needs a stopping condition, such as exhausting all possible simple path lengths.

[Each new depth limit](/posts/teaching-kids-day-507-depth-first-limit-search-and-iterative-deepening-search-algorithm-on-unweighted-graph) starts a fresh search. A square reached at the old limit has never had its neighbours explored from that route, so carrying a [global visited set](/posts/teaching-kids-day-267-all-paths-from-src-to-target-in-a-dag-via-dfs) into the next round could hide the exit.

After a search with limit 4 fails, a success at limit 5 must use five moves. If it used fewer, the preceding round would have found it too. This is what turns the first success into a minimum.
