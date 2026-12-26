---
slug: teaching-kids-day-96-perfect-number-validation-algorithm
title: "Perfect Number Validation Algorithm"
description: "A perfect number equals the sum of its positive divisors other than itself."
date: 2021-02-23
updated: 2026-12-26
tags: [Teaching Kids Programming, Number theory, Perfect numbers, Divisors, Factor pairs]
lesson:
  day: 96
  titleZh: "完美数验证算法"
  seconds: 919
  youtube: "689ziYHS0bI"
  bilibili: https://www.bilibili.com/video/BV13X4y1L7S6/
  helloacm: https://helloacm.com/teaching-kids-programming-perfect-number-validation-algorithm/
  practice: https://leetcode.com/problems/perfect-number/
  related: [253, 529]
---

A perfect number equals the sum of its positive divisors other than itself.

For 28 the divisors 1, 2, 4, 7 and 14 add back to 28. Testing 4 also reveals 7 because `4 × 7 = 28`.

Search only up to the [square root](/posts/teaching-kids-day-49-binary-search-algorithm-to-compute-the-square-root) and collect factor pairs. For a square such as 36, take care not to add the factor 6 twice.

For a small input we can check the faster pair search against a direct list of proper divisors. The upper limit deliberately excludes the input itself.

```python
n = 28
parts = [x for x in range(1, n) if n % x == 0]
print(parts, sum(parts) == n)  # [1, 2, 4, 7, 14] True
```

One is a small trap. It has no positive divisors strictly below itself, so the sum is zero. A search starting with 1 already in the total needs to deal with this input separately.
