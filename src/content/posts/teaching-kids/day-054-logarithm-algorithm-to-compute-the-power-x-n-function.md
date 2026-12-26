---
slug: teaching-kids-day-54-logarithm-algorithm-to-compute-the-power-x-n-function
title: "Logarithm Algorithm to Compute the Power x^n Function"
description: "How many multiplications does it take to raise a number to the thirteenth power?"
date: 2021-01-12
updated: 2026-12-26
tags: [Teaching Kids Programming, Recursion, Exponentiation by squaring, Divide and conquer, Time complexity]
lesson:
  day: 54
  titleZh: "幂函数的Log(N)求解算法"
  seconds: 1206
  youtube: "47fEQjGokbk"
  bilibili: https://www.bilibili.com/video/BV1QX4y1K7Lr/
  helloacm: https://helloacm.com/teaching-kids-programming-logarithm-algorithm-to-compute-the-power-xn-function/
  practice: https://leetcode.com/problems/powx-n/
  related: [280, 404]
---

How many multiplications does it take to raise a number to the thirteenth power?

Square repeatedly to obtain `x²`, `x⁴` and `x⁸`. Since 13 is `8 + 4 + 1`, the answer is `x⁸ × x⁴ × x`.

A [recursive version](/posts/teaching-kids-day-1-recursion-in-five-minutes) computes the half power once, squares it and includes one extra factor for an odd exponent. The exponent zero returns 1.

Reusing the squared base saves work even in a short loop. For nonnegative exponents, the [current low bit](/posts/teaching-kids-day-35-binary-and-decimal-conversion-algorithms) tells us whether to include the current power.

```python
base, exponent = 2, 13
result = 1
while exponent:
    if exponent % 2:
        result *= base
    base *= base
    exponent //= 2
print(result)  # 8192
```

For a negative exponent, take the reciprocal of the base first. Computing `2` to the power `-3` becomes cubing `1/2`, which gives `1/8`. Zero has no reciprocal.
