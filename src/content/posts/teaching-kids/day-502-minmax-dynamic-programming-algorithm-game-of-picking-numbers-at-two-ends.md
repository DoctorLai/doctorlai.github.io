---
slug: teaching-kids-day-502-minmax-dynamic-programming-algorithm-game-of-picking-numbers-at-two-ends
title: "Minmax Dynamic Programming Algorithm (Game of Picking Numbers at Two Ends)"
description: "The larger end of a row of sweets can hide an even better move for the other player."
date: 2022-07-26
updated: 2026-12-26
tags: [Teaching Kids Programming, Game theory, Minimax, Dynamic programming, Interval games]
lesson:
  day: 502
  titleZh: "Minmax 极大极小动态规划算法(两端取数游戏)"
  seconds: 934
  youtube: "Q_zwZ_su4Vs"
  bilibili: https://www.bilibili.com/video/BV18G4y1i76J/
  xigua: https://www.ixigua.com/7124831064660378149
  helloacm: https://helloacm.com/teaching-kids-programming-minmax-dynamic-programming-algorithm-game-of-picking-numbers-at-two-ends/
  practice: https://leetcode.com/problems/predict-the-winner/
  related: [391, 392, 393]
---

The larger end of a row of sweets can hide an even better move for the other player.

For `[8, 15, 3, 7]`, taking 8 exposes 15. Taking 7 first guarantees access to 15 after either reply. The [two end choices](/posts/teaching-kids-day-493-maximum-sum-of-k-numbers-from-front-and-back-of-array-prefix-suffix-sum-algorithm) lead to different remaining intervals.

[Cache the best score difference](/posts/teaching-kids-day-680-the-cache-function-decorator-in-python) on each interval. Taking an end earns its value minus the opponent's best difference on what remains.

At the end of a game with an even number of sweets in total, the two players might tie. The test for winning outright is a positive difference, not a nonnegative one. A row of two identical piles exposes the distinction.

For two remaining values 4 and 9, taking 9 leaves 4 for the opponent. The score stored for that interval is `9 - 4 = 5`. A caller choosing a move into that interval has to subtract this advantage.
