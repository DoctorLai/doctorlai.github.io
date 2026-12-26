---
slug: teaching-kids-day-413-probability-of-rolling-a-dice-strictly-increasing-order-one-after-another-math
title: "Probability of Rolling a Dice: Strictly Increasing Order One After Another (Math)"
description: "How often do three rolls of a fair die arrive in strictly increasing order?"
date: 2022-02-22
updated: 2026-12-26
tags: [Teaching Kids Programming, Probability, Dice, Combinations, Increasing sequences]
lesson:
  day: 413
  titleZh: "掷骰子得到严格递增序列数字的概率(数学)"
  seconds: 684
  youtube: "7jtE75pIoSQ"
  bilibili: https://www.bilibili.com/video/BV1RS4y1z79J/
  xigua: https://www.ixigua.com/7067661623829529096
  helloacm: https://helloacm.com/teaching-kids-programming-probability-of-rolling-a-dice-strictly-increasing-order-one-after-another/
  practice: https://leetcode.com/problems/dice-roll-simulation/
  related: [412]
---

How often do three rolls of a fair die arrive in strictly increasing order?

Choose [three distinct faces from six](/posts/teaching-kids-day-519-three-algorithms-to-compute-the-combination-number-recursion-dynamic-programming-math). For any chosen set, just one ordering is increasing. There are 20 such sets and `6³ = 216` ordered outcomes, so the probability is `5/54`.

Why is the answer smaller than one sixth? Repeated faces cannot contribute to any strictly increasing order.

We can verify the count without any random trials. A chained comparison rejects a tie in either adjacent pair.

```python
from itertools import product
rolls = product(range(1, 7), repeat=3)
print(sum(a < b < c for a, b, c in rolls))  # 20
```

For any three distinct faces, [all six orders](/posts/teaching-kids-day-93-introduction-to-permutation-and-combination) are equally likely and exactly one is increasing. The overall probability is below one sixth because some rolls repeat a face and cannot qualify in any order.
