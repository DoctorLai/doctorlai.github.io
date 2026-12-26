---
slug: teaching-kids-day-544-algorithms-to-find-the-pivot-integer-of-the-first-n-natural-numbers-bruteforce-algorithm-prefix-sum-binary-search-and-math-proof-solver
title: "Algorithms to Find the Pivot Integer of the First N Natural Numbers (Bruteforce Algorithm, Prefix Sum, Binary Search and Math Proof/Solver)"
description: "A pivot integer turns two triangular sums into one square."
date: 2022-12-05
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Triangular numbers, Prefix sums, Binary search]
lesson:
  day: 544
  titleZh: "查找前N个自然数的主元整数的算法(穷举+二分+前缀和+数学)"
  seconds: 1332
  youtube: "_Z9yBQTwneY"
  bilibili: https://www.bilibili.com/video/BV1BW4y1g77f/
  xigua: https://www.ixigua.com/7175548281886507552
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-find-the-pivot-integer-of-the-first-n-natural-numbers/
  leetcode: https://leetcode.com/problems/find-the-pivot-integer/
  related: [17, 302]
---

A pivot integer turns two triangular sums into one square.

For `n = 8`, the numbers 1 through 6 sum to 21, and so do 6 through 8. Adding the two equal sides counts 6 twice. Rearranging the sum formula gives `pivot² = n(n + 1)/2`.

Here the right side is 36. Check that the [integer square root](/posts/teaching-kids-day-49-binary-search-algorithm-to-compute-the-square-root) squares back to the exact total before accepting it.

Integer square roots allow an exact final check. On an input with no pivot, rounding down alone could otherwise return a plausible but incorrect number.

```python
from math import isqrt


def pivot(n):
    total = n * (n + 1) // 2
    k = isqrt(total)
    return k if k * k == total else -1


print(pivot(8), pivot(9))  # 6 -1
```

The linked pivot includes the middle value on both sides. An [ordinary array pivot](/posts/teaching-kids-day-396-index-with-equal-left-and-right-sums-prefix-and-suffix-sum-algorithm) excludes it from both. Subtracting the same value from each side preserves equality, so the two balance tests agree on `[1, 2, ..., n]`.
