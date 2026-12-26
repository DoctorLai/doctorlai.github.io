---
slug: teaching-kids-day-529-number-of-common-factors-bruteforce-algorithm-plus-greatest-common-divisor
title: "Number of Common Factors (Bruteforce Algorithm + Greatest Common Divisor)"
description: "Every common factor of two positive integers divides their greatest common divisor."
date: 2022-10-16
updated: 2026-12-26
tags: [Teaching Kids Programming, Number theory, Divisors, Greatest common divisor, Brute force]
lesson:
  day: 529
  titleZh: "共同因子数(蛮力搜索算法+最大公约数)"
  seconds: 438
  youtube: "YII73Qx77Zk"
  bilibili: https://www.bilibili.com/video/BV1pD4y1r7iL/
  xigua: https://www.ixigua.com/7155619614414930435
  helloacm: https://helloacm.com/teaching-kids-programming-number-of-common-factors-bruteforce-algorithm-greatest-common-divisor/
  leetcode: https://leetcode.com/problems/number-of-common-factors/
  justyy: https://justyy.com/archives/69100
  related: [13, 252, 231]
---

Every common factor of two positive integers divides their greatest common divisor.

For 18 and 24, the greatest common divisor is 6. Its divisors 1, 2, 3 and 6 are exactly the four common factors.

Compare scanning through 18 with checking [factor pairs](/posts/teaching-kids-day-96-perfect-number-validation-algorithm) only up to the square root of 6. When the common divisor is a square, count its square root only once.

We can list the common divisors as a check on the counting method. The greatest common divisor itself belongs in the list, so the upper bound is inclusive.

```python
from math import gcd
g = gcd(18, 24)
print([d for d in range(1, g + 1) if g % d == 0])  # [1, 2, 3, 6]
```

If the GCD is [prime](/posts/teaching-kids-day-146-generate-prime-numbers-using-sieve-of-eratosthenes-algorithms), there are exactly two common factors, 1 and that prime. For 14 and 21 the GCD is 7, so we can answer without listing all the divisors of either input.
