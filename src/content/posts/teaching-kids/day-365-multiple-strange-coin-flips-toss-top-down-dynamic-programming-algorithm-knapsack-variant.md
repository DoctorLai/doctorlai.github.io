---
slug: teaching-kids-day-365-multiple-strange-coin-flips-toss-top-down-dynamic-programming-algorithm-knapsack-variant
title: "Multiple Strange Coin Flips/Toss Top Down Dynamic Programming Algorithm (Knapsack Variant)"
description: "How likely are we to see exactly one head from two differently weighted coins?"
date: 2021-12-19
updated: 2026-12-26
tags: [Teaching Kids Programming, Probability, Coin tosses, Dynamic programming, Memoization]
lesson:
  day: 365
  titleZh: "背包变种-多个硬币正面概率-由上至下动态规划算法"
  seconds: 1424
  youtube: "BL6i6D44RrU"
  bilibili: https://www.bilibili.com/video/BV19Y411W7Z3/
  xigua: https://www.ixigua.com/7043524127134581278
  helloacm: https://helloacm.com/teaching-kids-programming-multiple-strange-coin-flips-toss-top-down-dynamic-programming-algorithm-knapsack-variant/
  leetcode: https://leetcode.com/problems/toss-strange-coins/
  related: [366, 595]
---

How likely are we to see exactly one head from two differently weighted coins?

Let the head probabilities be 0.2 and 0.7. The successful orders contribute `0.2 × 0.3` and `0.8 × 0.7`. Their sum is 0.62.

For a longer list, [cache the probability](/posts/teaching-kids-day-680-the-cache-function-decorator-in-python) by coin index and heads still needed. With no coins left, only a request for zero more heads succeeds.

The events “first head, second tail” and “first tail, second head” cannot happen together. That is why [their probabilities add](/posts/teaching-kids-day-412-probability-of-two-sixes-in-a-row-when-rolling-three-dices-math), whereas the probabilities of independent tosses within each event multiply.

```python
a, b = 0.2, 0.7
print(round(a * (1 - b) + (1 - a) * b, 2))  # 0.62
```

If we still need three heads but only two coins remain, that branch has probability zero. If we need zero heads, the remaining coins must all land tails. Reaching the target early does not guarantee success.
