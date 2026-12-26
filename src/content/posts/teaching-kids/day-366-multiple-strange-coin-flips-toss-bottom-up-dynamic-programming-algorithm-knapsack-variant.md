---
slug: teaching-kids-day-366-multiple-strange-coin-flips-toss-bottom-up-dynamic-programming-algorithm-knapsack-variant
title: "Multiple Strange Coin Flips/Toss Bottom Up Dynamic Programming Algorithm (Knapsack Variant)"
description: "A row of probabilities can describe every possible head count after a coin toss."
date: 2021-12-20
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Coin tosses, Probability, Tabulation]
lesson:
  day: 366
  titleZh: "背包变种-多个硬币正面概率-由下至上动态规划算法"
  seconds: 1106
  youtube: "6PxpqjfyOS4"
  bilibili: https://www.bilibili.com/video/BV12Z4y1Q7Es/
  xigua: https://www.ixigua.com/7043895377208017416
  helloacm: https://helloacm.com/teaching-kids-programming-multiple-strange-coin-flips-toss-bottom-up-dynamic-programming-algorithm-knapsack-variant/
  leetcode: https://leetcode.com/problems/toss-strange-coins/
  related: [365, 373]
---

A row of probabilities can describe every possible head count after a coin toss.

Start with probability one at zero heads. A fair toss splits that into `[0.5, 0.5]`. A second fair toss gives `[0.25, 0.5, 0.25]`: one head can arrive by two routes.

For an in-place update, [work from higher counts down](/posts/teaching-kids-day-374-0-1-knapsack-space-optimised-dynamic-programming-algorithm) so the current coin is not counted twice.

Here is the update with three fair tosses. A good check is that the final [probabilities still sum to one](/posts/teaching-kids-day-595-compute-the-probability-matrix-math-of-walking-in-a-grid-unique-paths).

```python
probs = [1.0, 0.0, 0.0, 0.0]
for i in range(1, 4):
    for j in range(i, 0, -1):
        probs[j] = (probs[j] + probs[j - 1]) / 2
    probs[0] /= 2
print(probs)  # [0.125, 0.375, 0.375, 0.125]
```

A coin with head probability one shifts every entry of the distribution one place to the right. A coin with probability zero leaves every entry where it was. These two extremes test the update without any rounding.
