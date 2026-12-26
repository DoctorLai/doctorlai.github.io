---
slug: teaching-kids-day-442-binary-search-algorithm-and-exponential-formula-math-to-solve-equation-x-x-2-2048
title: "Binary Search Algorithm and Exponential Formula (MATH) to Solve Equation x^x=2^2048"
description: "How do we solve x^x = 2^2048 without building enormous trial powers?"
date: 2022-04-08
updated: 2026-12-26
tags: [Teaching Kids Programming, Binary search, Logarithms, Exponential equations, Powers of two]
lesson:
  day: 442
  titleZh: "通过数学或二分搜索算法求解方程 x^x=2^2048"
  seconds: 642
  youtube: "o5C-uXz_-xo"
  bilibili: https://www.bilibili.com/video/BV1KS4y127D2/
  xigua: https://www.ixigua.com/7084354203270775303
  helloacm: https://helloacm.com/teaching-kids-programming-binary-search-algorithm-and-exponential-formula-math-to-solve-equation-xx22048/
  practice: https://leetcode.com/problems/powx-n/
  related: [404, 46, 54]
---

How do we solve `x^x = 2^2048` without building enormous trial powers?

Taking base-two logarithms gives `x log₂(x) = 2048`. For `x = 2^k`, this becomes `k × 2^k = 2048`. The choice `k = 8` works, so `x = 256`.

On the interval starting at 1 both positive factors grow with x. Binary search on the logarithmic form provides another route to the answer.

Once we suspect the answer is 256, Python can check the original equality without logarithms or rounding. Comparing the two integers is much easier than reading all their digits.

```python
print(256**256 == 2**2048)  # True
```

[Bracket the answer](/posts/teaching-kids-day-694-find-cubic-root-of-an-integer-brute-force-binary-search-algorithm-a-3-54872) before searching. At 128 the product `x log₂(x)` is 896, and at 512 it is 4608. The target lies between them, so no guess outside that interval is needed.
