---
slug: teaching-kids-day-636-compute-sum-of-1-1-plus-2-plus-n-using-math-and-python
title: "Compute Sum of 1/(1+2+..N) Using Math and Python"
description: "The reciprocals of triangular numbers hide a telescoping sum."
date: 2023-10-08
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Triangular numbers, Telescoping sums, Python]
lesson:
  day: 636
  titleZh: "数学求和Sum(1/(1+2+..N))"
  seconds: 709
  youtube: "3IWq_3L2RT4"
  bilibili: https://www.bilibili.com/video/BV1Qw411z7kX/
  xigua: https://www.ixigua.com/7290177016975295011
  helloacm: https://helloacm.com/teaching-kids-programming-compute-sum-of-1-12-n-using-math-and-python/
  practice: https://leetcode.com/problems/fraction-addition-and-subtraction/
  related: [422, 17]
---

The reciprocals of triangular numbers hide a telescoping sum.

The [kth triangular number](/posts/teaching-kids-day-302-progressive-stairs-via-simulation-binary-search-or-math) is `k(k+1)/2`. Its reciprocal can be written as `2/k - 2/(k+1)`. Adding neighbouring terms cancels the interior fractions.

The first `n` terms therefore total `2 - 2/(n+1)`. Check `n = 3` using `1 + 1/3 + 1/6`, then predict the limiting value.

The difference between the [partial sum](/posts/teaching-kids-day-155-implement-the-accumulate-function-in-python) and 2 is exactly `2/(n+1)`. That tells us how close we are to the limit without computing all the terms.

```python
from fractions import Fraction
n = 5
partial = sum(Fraction(2, k * (k + 1)) for k in range(1, n + 1))
print(partial, 2 - partial)  # 5/3 1/3
```

For the single term at `n = 4`, the triangular number is 10. The difference `2/4 - 2/5` is exactly `1/10`. Writing the next term as `2/5 - 2/6` shows which two fifths cancel.
