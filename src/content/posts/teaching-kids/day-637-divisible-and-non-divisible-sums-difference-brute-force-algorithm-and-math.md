---
slug: teaching-kids-day-637-divisible-and-non-divisible-sums-difference-brute-force-algorithm-and-math
title: "Divisible and Non-divisible Sums Difference (Brute Force Algorithm and Math)"
description: "Why can we subtract the sum of the multiples twice?"
date: 2023-10-13
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Divisibility, Arithmetic series, Multiples]
lesson:
  day: 637
  titleZh: "1到N自然数可被m整除和不可整除的数字之和的差异(穷举+数学)"
  seconds: 873
  youtube: "nSLbOeipKtQ"
  bilibili: https://www.bilibili.com/video/BV1bG411y7Bz/
  xigua: https://www.ixigua.com/7292130612427620904
  helloacm: https://helloacm.com/teaching-kids-programming-divisible-and-non-divisible-sums-difference-brute-force-algorithm-and-math/
  leetcode: https://leetcode.com/problems/divisible-and-non-divisible-sums-difference/
  related: [588, 371, 697]
---

Why can we subtract the sum of the multiples twice?

Start with the total of all numbers from 1 through 10, which is 55. The multiples of 3 contribute 18. Removing them once leaves the nonmultiples; removing them again gives the requested difference, 19.

For a general divisor `m`, the multiples sum to `m × k(k+1)/2` where `k = n // m`.

The formula still works when there are no multiples in the range. With `m > n`, the quotient is zero and we keep the [entire triangular sum](/posts/teaching-kids-day-17-math-induction-tool-sum-of-integers-and-sum-of-squares).

```python
def difference(n, m):
    k = n // m
    return n * (n + 1) // 2 - m * k * (k + 1)


print(difference(10, 3), difference(4, 5))  # 19 10
```

Set the divisor to 1. Every number belongs to the group we subtract, leaving the negative of the whole sum. This extreme case catches a formula that subtracts the multiples just once.
