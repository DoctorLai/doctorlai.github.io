---
slug: teaching-kids-day-184-dynamic-programming-to-compute-minimum-number-of-coins
title: "Dynamic Programming to Compute Minimum Number of Coins"
description: "A small table can rescue a coin choice that looks good but costs too much."
date: 2021-05-22
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Coin change, Unbounded knapsack, Tabulation]
lesson:
  day: 184
  titleZh: "最少零钱硬币数之动态规划算法"
  seconds: 1544
  youtube: "nJ4Ij1lfydw"
  bilibili: https://www.bilibili.com/video/BV1q44y1r7gv/
  helloacm: https://helloacm.com/teaching-kids-programming-dynamic-programming-algorithm-to-compute-minimum-number-of-coins/
  practice: https://leetcode.com/problems/coin-change/
  related: [163, 107, 363]
---

A small table can rescue a coin choice that looks good but costs too much.

With coins 1, 3 and 4, six can be made as `4 + 1 + 1` or `3 + 3`. To fill the entry for six, add one coin to the best entries for five, three and two.

Mark unreachable amounts separately. With only even coins, no number of additions can make five.

For a six-cent target, seven is a convenient marker for an impossible count. Even paying entirely with one-cent coins would take only six.

```python
coins = [1, 3, 4]
best = [0] + [7] * 6
for total in range(1, 7):
    for c in coins:
        if c <= total:
            best[total] = min(best[total], 1 + best[total - c])
print(best)  # [0, 1, 2, 1, 1, 2, 2]
```

With only 4-cent and 6-cent coins, every [reachable total](/posts/teaching-kids-day-360-find-partition-equal-subset-sum-bottom-up-dynamic-programming-algorithm) is even. Asking for 7 tests the impossible case. The program should report failure instead of treating the marker in the final cell as a real count.
