---
slug: teaching-kids-day-373-using-bottom-up-dynamic-programming-algorithm-to-solve-0-1-knapsack
title: "Using Bottom Up Dynamic Programming Algorithm to Solve 0/1 Knapsack"
description: "Each row of a knapsack table answers questions about one more available item."
date: 2021-12-28
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, 0/1 knapsack, Tabulation, Capacity constraints]
lesson:
  day: 373
  titleZh: "0/1背包问题(由下而上的动态规划算法)"
  seconds: 1347
  youtube: "K_H1OkjXaFc"
  bilibili: https://www.bilibili.com/video/BV1KR4y1s769/
  xigua: https://www.ixigua.com/7046806890868638221
  helloacm: https://helloacm.com/teaching-kids-programming-0-1-knapsack-problem-via-bottom-up-dynamic-programming-algorithm/
  practice: https://leetcode.com/problems/partition-equal-subset-sum/
  related: [372, 374, 360]
---

Each row of a knapsack table answers questions about one more available item.

For an item weighing 3 and worth 5, the entry at capacity 7 compares the previous row's value at 7 with that row's value at 4 plus 5.

The two alternatives both read from the previous row. Using the current row for the second alternative would allow us to [take another copy](/posts/teaching-kids-day-362-max-profit-of-rod-cutting-unbounded-knapsack-via-top-down-dynamic-programming-algorithm).

The table needs a column for capacity zero as well. With positive weights that column stays zero, so an exact fit can safely read the previous row's first entry.

To adapt the table to [equal partition](/posts/teaching-kids-day-359-find-partition-equal-subset-sum-top-down-dynamic-programming-algorithm), make the capacity half the total and let each item's value equal its weight. A best score exactly equal to capacity then certifies that one group fits the target sum.
