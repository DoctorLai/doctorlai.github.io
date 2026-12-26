---
slug: teaching-kids-day-371-math-proof-of-rule-integer-divisible-by-3
title: "Math Proof of Rule: Integer Divisible By 3"
description: "Why do the digits of a multiple of three also sum to a multiple of three?"
date: 2021-12-25
updated: 2026-12-26
tags: [Teaching Kids Programming, Number theory, Divisibility, Digit sums, Modular arithmetic]
lesson:
  day: 371
  titleZh: "整数能被3整除公式的数学证明"
  seconds: 538
  youtube: "xCsURQEh9kg"
  bilibili: https://www.bilibili.com/video/BV14m4y197Zw/
  xigua: https://www.ixigua.com/7045733651392233997
  helloacm: https://helloacm.com/teaching-kids-programming-proof-of-rule-integer-divisible-by-3/
  practice: https://leetcode.com/problems/add-digits/
  related: [11, 475, 230]
---

Why do the digits of a multiple of three also sum to a multiple of three?

Expand 324 as `3 × 100 + 2 × 10 + 4`. Both 100 and 10 leave remainder one on division by three. Replacing them with one preserves the remainder, leaving `3 + 2 + 4 = 9`.

The same reasoning works for every power of ten. Which other divisor of 9 gives a similar test?

Nine works too, since every positive power of ten leaves remainder one on division by nine. Compare 324 with 325: changing just the last digit changes both remainders by the same amount.

```python
n = 325
print(n % 9, sum(map(int, str(n))) % 9)  # 1 1
```

The digit-sum test does not work for every divisor. The number 12 is divisible by 4 but its digits add to 3. Ten leaves remainder 2 on division by 4, so a ten cannot be replaced by a one.
