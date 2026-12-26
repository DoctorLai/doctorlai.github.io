---
slug: teaching-kids-day-362-max-profit-of-rod-cutting-unbounded-knapsack-via-top-down-dynamic-programming-algorithm
title: "Max Profit of Rod Cutting (Unbounded Knapsack) via Top Down Dynamic Programming Algorithm"
description: "Should a rod be sold whole or split into smaller pieces?"
date: 2021-12-16
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Rod cutting, Unbounded knapsack, Memoization]
lesson:
  day: 362
  titleZh: "自顶向下动态规划算法的棒材切割最大利润(无界背包)"
  seconds: 994
  youtube: "H4CSM-YF5Yc"
  bilibili: https://www.bilibili.com/video/BV15F41167fG/
  xigua: https://www.ixigua.com/7042611384479121933
  helloacm: https://helloacm.com/teaching-kids-programming-max-profit-of-rod-cutting-unbounded-knapsack-via-top-down-dynamic-programming-algorithm/
  practice: https://leetcode.com/problems/integer-break/
  related: [363, 144, 235]
---

Should a rod be sold whole or split into smaller pieces?

Suppose lengths 1, 2 and 3 sell for 2, 5 and 6. For length 3, selling a length-two piece leaves one unit and earns 7 altogether. This beats the whole-rod price.

Try each possible first piece and [cache the best revenue](/posts/teaching-kids-day-680-the-cache-function-decorator-in-python) for the remaining length. The same size may be chosen again.

Each call below tries just the pieces that fit. A length of zero is the only case that requires no sale at all.

```python
from functools import cache


prices = [0, 2, 5, 6]


@cache
def revenue(n):
    if n == 0:
        return 0
    return max(prices[i] + revenue(n - i) for i in range(1, min(n, 3) + 1))


print(revenue(3), revenue(4))  # 7 10
```

A cut fee changes the decision. If each cut costs 2, selling the length-three rod as a two and a one earns only `5 + 2 - 2 = 5`. Selling it whole now wins with 6.
