---
slug: teaching-kids-day-107-dynamic-programming-to-compute-least-number-of-perfect-squares
title: "Dynamic Programming to Compute Least Number of Perfect Squares"
description: "Which square should be the last term in a shortest sum of squares?"
date: 2021-03-06
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Perfect squares, Unbounded knapsack, Tabulation]
lesson:
  day: 107
  titleZh: "动态规划算法来求最少完美数之和"
  seconds: 1110
  youtube: "vBuk_tfxJG0"
  bilibili: https://www.bilibili.com/video/BV1eV411Y7ev/
  helloacm: https://helloacm.com/teaching-kids-programming-dynamic-programming-algorithms-to-compute-the-least-number-of-perfect-squares/
  leetcode: https://leetcode.com/problems/perfect-squares/
  related: [710, 184]
---

Which square should be the last term in a shortest sum of squares?

For 12, taking 9 first leaves three ones. Taking 4 three times does better. For each total, try every square that fits and add one to the best answer for the remainder.

Starting with zero terms for total zero makes perfect squares cost one. Fill through 13 and compare the answers for two neighbouring totals.

Thirteen takes only two squares, 9 and 4, although twelve needs three. This is a useful reminder that a larger target need not require a longer solution.

```python
best = [0]
for n in range(1, 14):
    best.append(1 + min(best[n - s] for s in (1, 4, 9) if s <= n))
print(best[12:])  # [3, 2]
```

For 18, taking the [largest possible square first](/posts/teaching-kids-day-163-dynamic-programming-greedy-to-compute-the-min-change) gives `16 + 1 + 1`. Trying 9 as the first square gives `9 + 9`. The table must consider smaller squares even when a larger one fits.
