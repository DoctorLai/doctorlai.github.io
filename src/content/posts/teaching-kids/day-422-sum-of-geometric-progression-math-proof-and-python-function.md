---
slug: teaching-kids-day-422-sum-of-geometric-progression-math-proof-and-python-function
title: "Sum of Geometric Progression (Math Proof and Python Function)"
description: "A shifted copy of a geometric sum can cancel nearly all of its terms."
date: 2022-03-11
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Geometric series, Mathematical proof, Python]
lesson:
  day: 422
  titleZh: "等比数列求和公式数学证明及Python实现"
  seconds: 1132
  youtube: "qpsBH3BNSfk"
  bilibili: https://www.bilibili.com/video/BV1TF411t7nq/
  xigua: https://www.ixigua.com/7073981659825046046
  helloacm: https://helloacm.com/teaching-kids-programming-sum-of-geometric-progression-math-proof-and-python-function/
  practice: https://leetcode.com/problems/concatenation-of-consecutive-binary-numbers/
  related: [636, 17]
---

A shifted copy of a geometric sum can cancel nearly all of its terms.

Write `S = 1 + 2 + 4 + 8` and `2S = 2 + 4 + 8 + 16`. Subtracting leaves `S = 16 - 1`. Only the first and the new last term survived.

Repeat with ratio `q` and `n` terms. When the ratio is one, add the identical terms directly instead of dividing by zero.

For a first term of one, multiplying the sum by `q - 1` leaves `qⁿ - 1`. A loop over the powers lets us check the formula for small integer inputs.

```python
q, n = 3, 4
terms = [q ** i for i in range(n)]
print(terms, sum(terms), (q ** n - 1) // (q - 1))  # [1, 3, 9, 27] 40 40
```

When the ratio is one half, four terms give `1 + 1/2 + 1/4 + 1/8 = 15/8`. Each extra term halves the gap to 2. A strip of paper folded repeatedly shows the same pattern.
