---
slug: teaching-kids-day-46-binary-search-to-compute-the-logarithm-base-two-function
title: "Binary Search to Compute the Logarithm Base Two Function"
description: "The integer part of a base-two logarithm is a boundary between two powers."
date: 2021-01-04
updated: 2026-12-26
tags: [Teaching Kids Programming, Binary search, Logarithms, Powers of two, Boundary search]
lesson:
  day: 46
  titleZh: "二分算法求解对数函数y=log2(x)"
  seconds: 1679
  youtube: "-XpSAfwlY30"
  bilibili: https://www.bilibili.com/video/BV1Nh41127gW/
  helloacm: https://helloacm.com/teaching-kids-programming-binary-search-algorithm-to-compute-the-logarithm-base-two-function/
  practice: https://leetcode.com/problems/power-of-two/
  related: [75, 442, 49]
---

The integer part of a base-two logarithm is a boundary between two powers.

For 19 the boundary is `2⁴ ≤ 19 < 2⁵`, so the answer is 4. Search the possible exponents, moving right when a power is small enough and left when it is too large.

Try 16 and 15. The comparison at equality decides whether an exact power gets the right exponent.

For a positive Python integer, the position of the highest one-bit gives an independent check. Its index is one less than the [number of bits](/posts/teaching-kids-day-35-binary-and-decimal-conversion-algorithms).

```python
numbers = [15, 16, 19]
print([n.bit_length() - 1 for n in numbers])  # [3, 4, 4]
```

Think of the answer `k` as the label on a bucket containing integers from `2^k` through `2^(k+1) - 1`. For example, everything from 32 to 63 has label 5.
