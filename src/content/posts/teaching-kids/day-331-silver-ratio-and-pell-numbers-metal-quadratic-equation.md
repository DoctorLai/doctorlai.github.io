---
slug: teaching-kids-day-331-silver-ratio-and-pell-numbers-metal-quadratic-equation
title: "Silver Ratio and Pell Numbers (Metal Quadratic Equation)"
description: "What changes when we double the most recent term in a Fibonacci-style rule?"
date: 2021-11-13
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Silver ratio, Pell numbers, Quadratic equations]
lesson:
  day: 331
  titleZh: "白银比例和佩尔数列(贵金属分割)"
  seconds: 1982
  youtube: "vQrwpoLXKY8"
  bilibili: https://www.bilibili.com/video/BV1k3411874q/
  xigua: https://www.ixigua.com/7030322286276117029
  helloacm: https://helloacm.com/teaching-kids-programming-silver-ratio-and-pell-numbers-metal-quadratic-equation/
  practice: https://leetcode.com/problems/fibonacci-number/
  related: [319, 296]
---

What changes when we double the most recent term in a Fibonacci-style rule?

Starting with 0 and 1, the rule `P(n) = 2P(n-1) + P(n-2)` gives 2, 5, 12 and 29. The ratios `5/2`, `12/5` and `29/12` approach the silver ratio.

A limiting ratio must satisfy `r = 2 + 1/r`. Its positive solution is `1 + √2`.

Compare the last ratio of two Pell numbers with `1 + √2`. The recurrence uses only small integer operations until the final division.

```python
from math import sqrt
a, b = 0, 1
for _ in range(9):
    a, b = b, 2 * b + a
print(round(b / a, 5), round(1 + sqrt(2), 5))  # 2.41421 2.41421
```

The ratio rule explains the name “silver” by comparison with the golden ratio. A [Fibonacci step](/posts/teaching-kids-day-3-computing-fibonacci-numbers-using-3-methods) gives `1 + 1/r` from the previous ratio `r`. Doubling the latest term changes just the 1 at the front to 2.
