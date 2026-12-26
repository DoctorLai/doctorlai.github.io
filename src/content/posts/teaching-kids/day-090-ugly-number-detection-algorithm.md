---
slug: teaching-kids-day-90-ugly-number-detection-algorithm
title: "Ugly Number Detection Algorithm"
description: "An ugly number allows only 2, 3 and 5 as prime factors."
date: 2021-02-17
updated: 2026-12-26
tags: [Teaching Kids Programming, Number theory, Ugly numbers, Prime factors, Divisibility]
lesson:
  day: 90
  titleZh: "丑数判别算法"
  seconds: 724
  youtube: "dQFK_cpBmlg"
  bilibili: https://www.bilibili.com/video/BV1Sy4y1E7PA/
  helloacm: https://helloacm.com/teaching-kids-programming-ugly-number-detection-algorithm/
  leetcode: https://leetcode.com/problems/ugly-number
  related: [143, 581]
---

An ugly number allows only 2, 3 and 5 as prime factors.

Strip those factors as often as possible. Starting with 60, dividing by 2 twice leaves 15, then 3 and 5 bring it down to 1. Starting with 42 leaves 7.

Handle nonpositive inputs before dividing. The number 1 passes even though there is nothing to divide out.

A single division per factor would misclassify 60. Its second factor of two is still present after the first division.

```python
def ugly(n):
    if n < 1:
        return False
    for factor in (2, 3, 5):
        while n % factor == 0:
            n //= factor
    return n == 1


print(ugly(60), ugly(42))  # True False
```

A leftover value need not be [prime](/posts/teaching-kids-day-146-generate-prime-numbers-using-sieve-of-eratosthenes-algorithms) to disqualify the input. Starting with 98 leaves 49 after dividing out 2. No allowed factor divides 49, so we can stop without finding its factors.
