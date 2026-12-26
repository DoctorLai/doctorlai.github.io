---
slug: teaching-kids-day-592-back-tracking-algorithm-to-find-the-the-knights-tour-path-recursive-depth-first-search
title: "Back Tracking Algorithm to Find the The Knight’s Tour Path (Recursive Depth First Search)"
description: "A knight's tour must visit each square exactly once."
date: 2023-05-08
updated: 2026-12-26
tags: [Teaching Kids Programming, Backtracking, Knight's tour, Depth-first search, Chess]
lesson:
  day: 592
  titleZh: "寻找骑士旅行路径的回溯算法(递归深度优先搜索)"
  seconds: 1407
  youtube: "cRAbWk5hFII"
  bilibili: https://www.bilibili.com/video/BV1ac411K7wi/
  xigua: https://www.ixigua.com/7232775806060069408
  helloacm: https://helloacm.com/teaching-kids-programming-back-tracking-algorithm-to-find-the-the-knights-tour-path-recursive-depth-first-search/
  leetcode: https://leetcode.com/problems/the-knights-tour/
  related: [202, 31]
---

A knight's tour must visit each square exactly once.

Record the move number on the current square. Try each legal L-shaped move to an unvisited square, mark the destination and continue. If a route gets stuck early, erase its last mark before trying the next move.

Count the onward options of each candidate. Trying a constrained square first can reduce [backtracking](/posts/teaching-kids-day-118-recursive-backtracking-algorithm-to-compute-the-combinations) without changing which moves are legal.

A finished tour needs two checks. Every square must occur exactly once, and the sorted absolute changes in coordinates between successive visits must always be `[1, 2]`. A list of different squares alone is not enough.

A tiny board shows why a sequence of legal jumps may still fail. On a three-by-three board the centre has no legal knight move in or out, so no tour can visit all nine squares.
