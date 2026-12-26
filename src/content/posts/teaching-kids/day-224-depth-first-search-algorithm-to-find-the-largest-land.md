---
slug: teaching-kids-day-224-depth-first-search-algorithm-to-find-the-largest-land
title: "Depth First Search Algorithm to Find the Largest Land"
description: "What should a flood fill return if we want the largest island instead of the number of islands?"
date: 2021-07-01
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Islands, Flood fill, Depth-first search]
lesson:
  day: 224
  titleZh: "深度优先算法求最大岛屿大小"
  seconds: 912
  youtube: "2poU9729RpQ"
  bilibili: https://www.bilibili.com/video/BV1rL411p75H/
  helloacm: https://helloacm.com/teaching-kids-programming-depth-first-search-algorithm-to-find-the-largest-land/
  practice: https://leetcode.com/problems/max-area-of-island/
  related: [207, 275, 315]
---

What should a flood fill return if we want the largest island instead of the number of islands?

Return zero for water or a visited cell. For new land, mark it and add one to the areas found through its four neighbours. The first visit to each island now produces its entire area.

Keep the maximum across starting cells. A grid containing only water should leave it at zero.

[Marking a square before exploring](/posts/teaching-kids-day-263-find-if-path-exists-in-graph-via-depth-first-search-algorithm) its neighbours is important for the area calculation. In a two-by-two block every cell has two routes back to the starting corner, but the area must still come out to four.

Two islands of sizes 2 and 5 give three different answers to three similar questions: two islands, seven land cells and a largest area of five. Only the last one needs a maximum over completed fills.
