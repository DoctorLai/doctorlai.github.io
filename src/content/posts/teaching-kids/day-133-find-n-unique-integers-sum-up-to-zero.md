---
slug: teaching-kids-day-133-find-n-unique-integers-sum-up-to-zero
title: "Find N Unique Integers Sum up to Zero"
description: "Pairs of opposite numbers give us a zero sum for free."
date: 2021-04-01
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Zero sum, Distinct integers, Opposite pairs]
lesson:
  day: 133
  titleZh: "构建零和独有数组的算法"
  seconds: 739
  youtube: "7OUAKJeN1rg"
  bilibili: https://www.bilibili.com/video/BV1CK411w7i8/
  helloacm: https://helloacm.com/teaching-kids-programming-find-n-unique-integers-sum-up-to-zero/
  leetcode: https://leetcode.com/problems/find-n-unique-integers-sum-up-to-zero/
  related: [356, 411]
---

Pairs of opposite numbers give us a zero sum for free.

For five distinct integers take `-2, -1, 0, 1, 2`. For six, leave out zero and use the three pairs with magnitudes 1, 2 and 3.

Each pair adds two unused values without changing the sum. Which single value can be added when the required size is odd?

There is also a single formula for both parities. Start at `1 - n` and step by two; corresponding entries from opposite ends cancel.

```python
def zero_sum(n):
    return list(range(1 - n, n, 2))


print(zero_sum(5), zero_sum(6))  # [-4, -2, 0, 2, 4] [-5, -3, -1, 1, 3, 5]
```

A one-element answer has to be `[0]`. For any larger size we can extend a smaller answer by adding a positive number larger than every existing magnitude and its negative. This preserves uniqueness and the sum.
