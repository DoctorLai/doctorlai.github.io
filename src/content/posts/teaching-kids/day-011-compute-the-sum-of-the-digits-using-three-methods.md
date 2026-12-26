---
slug: teaching-kids-day-11-compute-the-sum-of-the-digits-using-three-methods
title: "Compute the Sum of the Digits using Three Methods"
description: "Three ways to sum digits all need to visit the same decimal places."
date: 2020-12-01
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Digit sums, Integer division, Remainders]
lesson:
  day: 11
  titleZh: "求数字之和的三种算法"
  seconds: 600
  youtube: "piTPdS_YeDU"
  bilibili: https://www.bilibili.com/video/BV1Ra4y1p7Si/
  helloacm: https://helloacm.com/teaching-kids-programming-compute-the-sum-of-the-digits-using-three-methods/
  practice: https://leetcode.com/problems/add-digits/
  related: [371, 641, 561]
---

Three ways to sum digits all need to visit the same decimal places.

For 507, converting to text gives the characters `5`, `0` and `7`. Arithmetic reads them backwards: `divmod(507, 10)` gives 50 and 7. Repeat with 50, then 5.

A [recursive version](/posts/teaching-kids-day-1-recursion-in-five-minutes) adds the remainder to the digit sum of the quotient. Check that zero terminates and that the middle zero does not hide the 5.

The two results of `divmod` save us from calculating the quotient and remainder separately. Watch the quotient shrink by one decimal place each time.

```python
n, total = 507, 0
while n:
    n, digit = divmod(n, 10)
    total += digit
print(total)  # 12
```

The linked exercise repeats the sum until only one digit remains. Starting with 507 gives 12, then 3. Adding the digits once and stopping would answer a different question.
