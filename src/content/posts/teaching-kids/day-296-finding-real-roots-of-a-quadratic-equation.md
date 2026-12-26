---
slug: teaching-kids-day-296-finding-real-roots-of-a-quadratic-equation
title: "Finding Real Roots of a Quadratic Equation"
description: "How many times does a quadratic curve cross the horizontal axis?"
date: 2021-09-30
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Quadratic equations, Discriminant, Real roots]
lesson:
  day: 296
  titleZh: "计算一元二次方程的实数根"
  seconds: 1543
  youtube: "uibKiX8lDgI"
  bilibili: https://www.bilibili.com/video/BV1i44y147pG/
  helloacm: https://helloacm.com/teaching-kids-programming-finding-real-roots-of-a-quadratic-equation/
  practice: https://leetcode.com/problems/sort-transformed-array/
  related: [294, 331]
---

How many times does a quadratic curve cross the horizontal axis?

For `x² - 5x + 6`, the discriminant is `25 - 24 = 1`, giving two real roots, 2 and 3. A zero discriminant gives a repeated root, while a negative one gives no real roots.

Check the coefficient of the squared term before dividing. If it vanishes, the problem is no longer quadratic. The practice problem uses the same curve to [transform a sorted list](/posts/teaching-kids-day-459-square-of-a-list-using-two-pointer-algorithm).

Substitution is a simple check for proposed roots. With small integer roots we can also find both intersections directly by scanning a short range of x values.

```python
print([x for x in range(-5, 6) if x * x - 5 * x + 6 == 0])  # [2, 3]
```

A double root is easy to miss in a drawing. The curve `y = (x - 3)²` meets the axis at 3 and turns back upwards. Looking only for a change of sign would miss it.
