---
slug: teaching-kids-day-32-sum-of-first-n-odd-numbers-with-math-induction
title: "Sum of First N Odd Numbers (with Math Induction)"
description: "Why do the first few odd numbers add to perfect squares?"
date: 2020-12-21
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Odd numbers, Perfect squares, Mathematical induction]
lesson:
  day: 32
  titleZh: "前N个奇数之和(数学归纳法)"
  seconds: 452
  youtube: "qIn_Uig9FbI"
  bilibili: https://www.bilibili.com/video/BV1Ri4y157qT/
  helloacm: https://helloacm.com/teaching-kids-programming-sum-of-first-n-odd-numbers-with-math-induction/
  practice: https://leetcode.com/problems/find-the-pivot-integer/
  related: [17, 33, 605]
---

Why do the first few odd numbers add to perfect squares?

A square of side 3 has nine dots. Extend it to side 4 by adding a row of four and a column of three. The seven new dots form an L, and `9 + 7 = 16`.

For side `n` the next border has `2n + 1` dots. This supplies the induction step from `n²` to `(n+1)²`.

Here are the first five squares built one border at a time. The consecutive differences are exactly the odd numbers we started with.

```python
from itertools import accumulate
print(list(accumulate(range(1, 10, 2))))  # [1, 4, 9, 16, 25]
```

Between `7²` and `8²` the difference is `64 - 49 = 15`. In the picture the new border is two strips of length 8 sharing one corner, so we [count that corner only once](/posts/teaching-kids-day-588-sum-the-multiples-in-a-range-using-venn-diagram-math-and-bruteforce-algorithm).
