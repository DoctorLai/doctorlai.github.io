---
slug: teaching-kids-day-163-dynamic-programming-greedy-to-compute-the-min-change
title: "Dynamic Programming / Greedy to Compute the Min Change"
description: "Does taking the largest available coin always minimise the count?"
date: 2021-05-01
updated: 2026-12-26
tags: [Teaching Kids Programming, Greedy algorithms, Coin change, Dynamic programming, Optimality]
lesson:
  day: 163
  titleZh: "最少零钱贪心算法"
  seconds: 1446
  youtube: "IiFM8vKj9_Q"
  bilibili: https://www.bilibili.com/video/BV1oK4y1o7BH/
  helloacm: https://helloacm.com/teaching-kids-programming-dynamic-programming-or-greedy-algorithm-to-compute-the-min-change/
  practice: https://leetcode.com/problems/coin-change/
  related: [184, 363]
---

Does taking the largest available coin always minimise the count?

For 41 cents with American coins, take 25, 10, 5 and 1. Division and remainder give the number of each denomination without subtracting one coin at a time.

Now change the denominations to 1, 3 and 4. Making 6 [greedily](/posts/teaching-kids-day-30-greedy-algorithm-of-buying-cars) takes three coins, whereas two 3s suffice. The coin system matters.

This trace records the coins rather than just their number. It makes it easy to check both that the bill is paid exactly and that the largest available coin was always taken first.

```python
remaining = 41
coins = []
for value in (25, 10, 5, 1):
    count, remaining = divmod(remaining, value)
    coins.extend([value] * count)
print(coins)  # [25, 10, 5, 1]
```

For the [table version](/posts/teaching-kids-day-98-introduction-to-dynamic-programming-algorithm), cover up the last coin of a payment of 6. The amount underneath is 5, 3 or 2. One of those amounts, 3, needs just one coin, so putting the last coin back gives a two-coin payment.
