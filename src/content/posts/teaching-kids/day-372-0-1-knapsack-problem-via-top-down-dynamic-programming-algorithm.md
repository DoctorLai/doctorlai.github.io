---
slug: teaching-kids-day-372-0-1-knapsack-problem-via-top-down-dynamic-programming-algorithm
title: "0/1 Knapsack Problem via Top Down Dynamic Programming Algorithm"
description: "A 0/1 knapsack decision uses each item at most once."
date: 2021-12-27
updated: 2026-12-28
tags: [Teaching Kids Programming, Dynamic programming, 0/1 knapsack, Recursion, Memoization]
lesson:
  day: 372
  titleZh: "0/1背包问题(自上而下的动态规划算法)"
  seconds: 969
  youtube: "rdO3NInZ8NA"
  bilibili: https://www.bilibili.com/video/BV1Bq4y1m72b/
  xigua: https://www.ixigua.com/7046458026055696926
  helloacm: https://helloacm.com/teaching-kids-programming-0-1-knapsack-problem-via-top-down-dynamic-programming-algorithm/
  practice: https://leetcode.com/problems/ones-and-zeroes/
  related: [373, 374, 643]
---

A 0/1 knapsack decision uses each item at most once.

For capacity 5, consider items of weight 2 and 3 worth 4 and 5. Taking both earns 9. A single item of weight 5 worth 8 looks attractive but loses to that pair.

Cache the best result by next item and remaining capacity. Advance to the next item whether the current choice is [taken or skipped](/posts/teaching-kids-day-213-sum-of-distinct-positive-factorial-numbers-via-dfs-algorithm).

Consider two calls that both have capacity 3 left. One may still have a valuable weight-three item available while the other has already passed it. This is why the remaining capacity alone is not a [suitable cache key](/posts/teaching-kids-day-680-the-cache-function-decorator-in-python).

In the zeros-and-ones exercise each string has two costs. Choosing `001` uses two of our zeroes and one of our ones. A remaining budget of three characters tells us too little to decide whether that string fits.

Spending a fixed budget on [online ads](/posts/2026/ipinyou-real-time-bidding-contest) is a similar problem, except that we have to decide on each ad before seeing the next.
