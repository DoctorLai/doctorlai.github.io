---
slug: teaching-kids-day-398-estimate-the-math-continued-fraction-value-in-python-recursion-and-iterative-algorithm
title: "Estimate the Math Continued Fraction Value in Python (Recursion and Iterative Algorithm)"
description: "A continued fraction can be evaluated from the deepest denominator upwards."
date: 2022-02-02
updated: 2026-12-26
tags: [Teaching Kids Programming, Recursion, Continued fractions, Iteration, Python]
lesson:
  day: 398
  titleZh: "数学连分数的求值算法(递归和迭代)"
  seconds: 1223
  youtube: "--IwdQuxMxQ"
  bilibili: https://www.bilibili.com/video/BV1KU4y1F7wL/
  xigua: https://www.ixigua.com/7060238081521254925
  helloacm: https://helloacm.com/teaching-kids-programming-estimate-the-continued-fraction-value-in-python-recursion-and-iterative-algorithm/
  practice: https://leetcode.cn/problems/deep-dark-fraction/
  related: [319, 331]
---

A continued fraction can be evaluated from the deepest denominator upwards.

Start with 1 and replace the current value `x` by `1 + 1/x`. The first results are 2, 1.5 and about 1.667. Each iteration adds another layer to the fraction.

Write a [recursive version](/posts/teaching-kids-day-1-recursion-in-five-minutes) with a fixed depth and compare the two answers. An infinite expression still needs a stopping rule in a program.

Exact fractions let us see the pattern before any decimal rounding. After five updates, both the numerator and denominator are familiar [Fibonacci numbers](/posts/teaching-kids-day-3-computing-fibonacci-numbers-using-3-methods).

```python
from fractions import Fraction
x = Fraction(1)
for _ in range(5):
    x = 1 + 1 / x
print(x)  # 13/8
```

The linked problem gives the layers as a list. Read `[2, 3, 4]` from the right: 4 becomes `3 + 1/4 = 13/4`, then `2 + 4/13 = 30/13`. The order of the layers matters.
