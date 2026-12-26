---
slug: teaching-kids-day-363-max-profit-of-rod-cutting-unbounded-knapsack-via-bottom-up-dynamic-programming-algorithm
title: "Max Profit of Rod Cutting (Unbounded Knapsack) via Bottom Up Dynamic Programming Algorithm"
description: "A price table can be extended one unit of rod at a time."
date: 2021-12-17
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Rod cutting, Unbounded knapsack, Tabulation]
lesson:
  day: 363
  titleZh: "由底至上动态规划算法的棒材切割最大利润(无界背包)"
  seconds: 842
  youtube: "vL9rxKDRHbI"
  bilibili: https://www.bilibili.com/video/BV1rF411q7KL/
  xigua: https://www.ixigua.com/7042792556077253151
  helloacm: https://helloacm.com/teaching-kids-programming-max-profit-of-rod-cutting-unbounded-knapsack-via-bottom-up-dynamic-programming-algorithm/
  practice: https://leetcode.com/problems/coin-change/
  related: [362, 184]
---

A price table can be extended one unit of rod at a time.

With length-one pieces worth 2 and length-two pieces worth 5, start the revenue table at zero for no rod. The next four entries are 2, 5, 7 and 10.

For each new length, combine a sale price with an [already computed remainder](/posts/teaching-kids-day-98-introduction-to-dynamic-programming-algorithm). Save the winning first cut as well if we want to reconstruct the pieces.

Here the table index is the length of rod to sell. The second candidate becomes available only once two units of rod will fit.

```python
best = [0, 2]
for n in range(2, 5):
    best.append(max(2 + best[n - 1], 5 + best[n - 2]))
print(best)  # [0, 2, 5, 7, 10]
```

Try adding a length-three price of 8. At length four, a three and a one now earn 10, tying two pieces of length two. The best revenue is unique even when the cutting plan is not.
