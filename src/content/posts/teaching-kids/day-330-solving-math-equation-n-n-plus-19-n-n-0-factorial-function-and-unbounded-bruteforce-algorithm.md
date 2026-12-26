---
slug: teaching-kids-day-330-solving-math-equation-n-n-plus-19-n-n-0-factorial-function-and-unbounded-bruteforce-algorithm
title: "Solving Math Equation n*n+19*n-n!=0 (Factorial Function and Unbounded Bruteforce Algorithm)"
description: "How long should a search for a factorial equation continue?"
date: 2021-11-12
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Factorials, Brute force, Growth rates]
lesson:
  day: 330
  titleZh: "求n*n+19n-n!=0的解(阶乘函数)"
  seconds: 877
  youtube: "Gu29p02IlN8"
  bilibili: https://www.bilibili.com/video/BV1q34y1d7ek/
  xigua: https://www.ixigua.com/7029828144496542238
  helloacm: https://helloacm.com/teaching-kids-programming-solving-math-equation-nn19n-n0/
  practice: https://leetcode.com/problems/factorial-trailing-zeroes/
  related: [71, 10]
---

How long should a search for a factorial equation continue?

For `n² + 19n = n!`, try nonnegative integers while maintaining the factorial by multiplication. At 4 the left side is 92 and the right side 24. At 5 both equal 120.

To investigate larger inputs, compare [growth factors](/posts/teaching-kids-day-18-introduction-to-algorithmic-complexity). Beyond 5 the factorial multiplies by at least six each step, while the [quadratic](/posts/teaching-kids-day-296-finding-real-roots-of-a-quadratic-equation) grows by less than a factor of two.

We can reuse the current product at each trial. Including zero explicitly tests the convention that zero factorial is one.

```python
factorial = 1
answers = []
for n in range(7):
    if n:
        factorial *= n
    if n * (n + 19) == factorial:
        answers.append(n)
print(answers)  # [5]
```

For positive `n` we can cancel a factor of `n` and compare `(n - 1)!` with `n + 19`. At 5 both are 24. At 6 the first side jumps to 120 while the second reaches only 25.
