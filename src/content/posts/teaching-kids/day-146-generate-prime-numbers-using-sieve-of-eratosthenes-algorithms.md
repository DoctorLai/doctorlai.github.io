---
slug: teaching-kids-day-146-generate-prime-numbers-using-sieve-of-eratosthenes-algorithms
title: "Generate Prime Numbers using Sieve of Eratosthenes Algorithms"
description: "Why does the sieve start crossing off multiples of a prime at its square?"
date: 2021-04-14
updated: 2026-12-26
tags: [Teaching Kids Programming, Number theory, Prime numbers, Sieve of Eratosthenes, Multiples]
lesson:
  day: 146
  titleZh: "Eratosthenes质数算法"
  seconds: 1545
  youtube: "M_vDGRRhVQ0"
  bilibili: https://www.bilibili.com/video/BV1q54y1b7Sd/
  helloacm: https://helloacm.com/teaching-kids-programmaing-generate-prime-numbers-using-sieve-of-eratosthenes-algorithms/
  justyy: https://justyy.com/archives/73184
  practice: https://leetcode.com/problems/count-primes/
  related: [253, 581]
---

Why does the sieve start crossing off multiples of a prime at its square?

By the time we reach 5, the smaller multiples 10, 15 and 20 have already been removed by 2 or 3. The first new mark is 25.

On a chart through 30, cross out multiples of 2, 3 and 5. Every composite left to consider would need a factor no larger than the [square root of 30](/posts/teaching-kids-day-49-binary-search-algorithm-to-compute-the-square-root).

Start with the numbers 2 through 30 marked as candidates. The upper endpoint in `range` needs an extra one if the chart includes 30.

```python
from math import isqrt
limit = 30
prime = [False, False] + [True] * (limit - 1)
for p in range(2, isqrt(limit) + 1):
    if prime[p]:
        for multiple in range(p * p, limit + 1, p):
            prime[multiple] = False
print([i for i, keep in enumerate(prime) if keep])  # [2, 3, 5, 7, 11, 13, 17, 19, 23, 29]
```

The linked problem counts primes **below** a limit. With limit 11 the answer is four: 2, 3, 5 and 7. Raising the limit to 12 is what finally admits 11.

To test one large number on its own, [trial division with 6k ± 1](/posts/2026/optimising-prime-testing) needs far less work than a full sieve.
