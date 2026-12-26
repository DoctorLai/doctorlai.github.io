---
slug: teaching-kids-day-155-implement-the-accumulate-function-in-python
title: "Implement the Accumulate Function in Python"
description: "What does an accumulating iterator remember between yields?"
date: 2021-04-23
updated: 2026-12-26
tags: [Teaching Kids Programming, Python, Prefix sums, Generators, itertools.accumulate]
lesson:
  day: 155
  titleZh: "Python的accumulate函数的实现"
  seconds: 1210
  youtube: "a2GStfm1hL0"
  bilibili: https://www.bilibili.com/video/BV1A64y1i7Sq/
  helloacm: https://helloacm.com/teaching-kids-programming-implement-the-accumulate-function-in-python/
  practice: https://leetcode.com/problems/running-sum-of-1d-array/
  related: [38, 679, 290]
---

What does an accumulating iterator remember between yields?

Feed it 4, 1 and 6. It should [yield](/posts/teaching-kids-day-60-re-implement-the-enumerate-in-python-using-yield-in-a-generator) 4, 5 and 11. Each new output combines just the previous total and the incoming value, so the whole prefix need not be stored.

Replace addition with `max`. The outputs now describe the largest value seen up to each position.

These two calls read the same sequence but keep different summaries of its past. In a running maximum, an item smaller than the previous record leaves the output unchanged.

```python
from itertools import accumulate
values = [4, 1, 6]
print(list(accumulate(values)), list(accumulate(values, max)))  # [4, 5, 11] [4, 4, 6]
```

A running total can be undone. Starting with totals `[4, 5, 11]`, keep the first value and subtract neighbouring totals to recover 1 and 6. This checks that no input was skipped.
