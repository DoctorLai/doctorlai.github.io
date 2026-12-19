---
slug: teaching-kids-day-362-max-profit-of-rod-cutting-unbounded-knapsack-via-top-down-dynamic-programming-algorithm
title: "Max Profit of Rod Cutting (Unbounded Knapsack) via Top Down Dynamic Programming Algorithm"
description: "Should a rod be sold whole or split into smaller pieces?"
date: 2021-12-16
tags: [Teaching Kids Programming, Dynamic programming]
lesson:
  day: 362
  titleZh: "自顶向下动态规划算法的棒材切割最大利润(无界背包)"
  seconds: 994
  youtube: "H4CSM-YF5Yc"
  bilibili: https://www.bilibili.com/video/BV15F41167fG/
  xigua: https://www.ixigua.com/7042611384479121933
  helloacm: https://helloacm.com/teaching-kids-programming-max-profit-of-rod-cutting-unbounded-knapsack-via-top-down-dynamic-programming-algorithm/
  practice: https://leetcode.com/problems/integer-break/
---

Should a rod be sold whole or split into smaller pieces?

Suppose lengths 1, 2 and 3 sell for 2, 5 and 6. For length 3, selling a length-two piece leaves one unit and earns 7 altogether. This beats the whole-rod price.

Try each possible first piece and cache the best revenue for the remaining length. The same size may be chosen again.
