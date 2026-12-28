---
slug: teaching-kids-day-162-sum-of-four-numbers-using-depth-first-search-algorithm
title: "Sum of Four Numbers using Depth First Search Algorithm"
description: "Four Sum can be explored as a sequence of four decisions."
date: 2021-04-30
updated: 2026-12-28
tags: [Teaching Kids Programming, Backtracking, Four Sum, Depth-first search, Combinations]
lesson:
  day: 162
  titleZh: "深度优先算法找四数之和"
  seconds: 778
  youtube: "nC2ibj1zVuM"
  bilibili: https://www.bilibili.com/video/BV1Zv411L7dm/
  helloacm: https://helloacm.com/teaching-kids-programming-sum-of-four-numbers-using-depth-first-search-algorithm/
  practice: https://leetcode.com/problems/4sum/
  related: [164, 466, 223]
---

Four Sum can be explored as a sequence of four decisions.

For target 10 and values `[1, 2, 3, 4, 8]`, choosing 1 then 2 leaves two slots and a remaining target of 7. The pair 3 and 4 completes the path.

Start the next search after the chosen index. Stop when there are [fewer remaining positions than slots](/posts/teaching-kids-day-118-recursive-backtracking-algorithm-to-compute-the-combinations), even if the remaining target looks promising.

Be careful with pruning on the remaining sum. If negative entries are allowed, a partial sum that is already above the target can still come back down. Pruning based on too few remaining positions is safe either way.

With sorted entries, add the four smallest available values before exploring a fresh quadruple. If even they exceed the target, no selection of four can work. This test remains valid with negative values.
