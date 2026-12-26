---
slug: teaching-kids-day-403-math-simplified-fractions-where-denominator-is-less-than-or-equal-to-n
title: "Math Simplified Fractions where Denominator is Less-than-or-equal-to N"
description: "How can we list fractions without printing the same rational value twice?"
date: 2022-02-09
updated: 2026-12-26
tags: [Teaching Kids Programming, Number theory, Reduced fractions, Greatest common divisor, Coprime integers]
lesson:
  day: 403
  titleZh: "数学简化的分数"
  seconds: 921
  youtube: "T2GxlLOWA2Y"
  bilibili: https://www.bilibili.com/video/BV13u411976x/
  xigua: https://www.ixigua.com/7062837694820254238
  helloacm: https://helloacm.com/teaching-kids-programming-math-simplified-fractions-where-denominator-is-less-than-or-equal-to-n/
  leetcode: https://leetcode.com/problems/simplified-fractions/
  related: [13, 529]
---

How can we list fractions without printing the same rational value twice?

For denominators through 4, the proper positive fractions are `1/2`, `1/3`, `2/3`, `1/4` and `3/4`. The missing `2/4` has already appeared in reduced form.

Try numerators strictly below each denominator and keep a pair only when its greatest common divisor is one. No floating-point comparisons are needed.

Python's `gcd` checks the reduction rule directly. Looping through denominators first groups the answers by their original denominator, not by their numerical value.

```python
from math import gcd
fractions = [f"{p}/{q}" for q in range(2, 5) for p in range(1, q)
             if gcd(p, q) == 1]
print(fractions)  # ['1/2', '1/3', '2/3', '1/4', '3/4']
```

With denominator 6, only numerators 1 and 5 survive. The candidates `2/6`, `3/6` and `4/6` reduce to fractions already listed with denominators 3 or 2.
