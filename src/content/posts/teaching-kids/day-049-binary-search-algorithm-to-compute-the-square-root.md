---
slug: teaching-kids-day-49-binary-search-algorithm-to-compute-the-square-root
title: "Binary Search Algorithm to Compute the Square Root"
description: "An integer square root need not have a square equal to the input."
date: 2021-01-07
updated: 2026-12-28
tags: [Teaching Kids Programming, Binary search, Integer square root, Perfect squares, Boundary search]
lesson:
  day: 49
  titleZh: "二分搜索算法求根号的值"
  seconds: 1243
  youtube: "_-bDvuBDxis"
  bilibili: https://www.bilibili.com/video/BV1dv411x7U7/
  helloacm: https://helloacm.com/teaching-kids-programming-binary-search-algorithm-to-compute-the-square-root/
  leetcode: https://leetcode.com/problems/sqrtx/
  related: [701, 89, 694]
---

An integer square root need not have a square equal to the input.

Look for the largest integer whose square is at most 26. Five works and six fails, which pins the answer down even though no integer squares to 26.

The test [changes only once](/posts/teaching-kids-day-56-binary-search-algorithm-to-find-first-bad-version) as the candidate increases. Keep the last successful midpoint and test 0, 1 and the neighbours of a perfect square.

The square root rounded down should satisfy two inequalities at once. The second one catches answers that are too small even if the first comparison succeeds.

```python
from math import isqrt
n = 26
r = isqrt(n)
print(r, r * r <= n < (r + 1) ** 2)  # 5 True
```

For 99, the two bounds are `9² = 81` and `10² = 100`. Although 10 is much closer to the real root, the integer square root is 9 because the rule is to round down.

If a number above 1 isn't prime, it has a factor between 2 and its square root. That's why a [test for primes](/posts/2026/optimising-prime-testing) can stop there.
