---
slug: teaching-kids-day-652-the-birthday-candles-problem-three-algorithms
title: "The Birthday Candles Problem (Three Algorithms)"
description: "Which birthday brings the total number of candles to 231?"
date: 2023-12-01
updated: 2026-12-26
tags: [Teaching Kids Programming, Binary search, Triangular numbers, Arithmetic series, Inverse functions]
lesson:
  day: 652
  titleZh: "生日蜡烛问题(三种算法)"
  seconds: 1059
  youtube: "8cuOUwiV05M"
  bilibili: https://www.bilibili.com/video/BV1HC4y1q7ak/
  xigua: https://www.ixigua.com/7317254130777784884
  helloacm: https://helloacm.com/teaching-kids-programming-the-birthday-candles-problem-three-algorithms/
  practice: https://leetcode.com/problems/arranging-coins/
  related: [653, 302]
---

Which birthday brings the total number of candles to 231?

If the nth birthday uses n candles, the running total is `n(n+1)/2`. Since `21 × 22 / 2 = 231`, the answer is the twenty-first birthday.

Try accumulating one birthday at a time, binary searching the increasing totals and [solving the quadratic](/posts/teaching-kids-day-296-finding-real-roots-of-a-quadratic-equation). A target of 232 tests whether each method checks exact equality.

Multiplying the [triangular sum](/posts/teaching-kids-day-17-math-induction-tool-sum-of-integers-and-sum-of-squares) by eight and adding one produces an odd square, `(2n + 1)²`. This gives a direct integer test for the proposed total.

```python
from math import isqrt


def age(total):
    n = (isqrt(8 * total + 1) - 1) // 2
    return n if n * (n + 1) // 2 == total else None


print(age(231), age(232))  # 21 None
```

After 21 birthdays we have used 231 candles. The next total is 253, so every target from 232 through 252 falls in the same gap. Binary search can locate that gap even when there is no exact answer.
