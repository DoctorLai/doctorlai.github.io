---
slug: teaching-kids-day-222-determine-a-armstrong-number
title: "Determine a Armstrong Number"
description: "An Armstrong number can be reconstructed from powers of its own digits."
date: 2021-06-29
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Armstrong numbers, Decimal digits, Exponentiation]
lesson:
  day: 222
  titleZh: "阿姆斯壮数算法"
  seconds: 1147
  youtube: "k4n94MG2jB0"
  bilibili: https://www.bilibili.com/video/BV1Hf4y1b7vt/
  helloacm: https://helloacm.com/teaching-kids-programming-determine-a-armstrong-number/
  practice: https://leetcode.com/problems/armstrong-number/
  related: [84, 11]
---

An Armstrong number can be reconstructed from powers of its own digits.

For 153 there are three digits, so compute `1³ + 5³ + 3³ = 1 + 125 + 27 = 153`. A four-digit input needs fourth powers instead.

Keep the original value before [repeatedly dividing to extract digits](/posts/teaching-kids-day-564-algorithms-to-separate-the-digits-of-a-number-array). Otherwise the final comparison may accidentally be against zero.

The exponent can be read directly from the [number of decimal characters](/posts/teaching-kids-day-344-algorithms-to-count-numbers-with-odd-number-of-digits). Compare 153 with the adjacent number 154 to check that the equality is doing real work.

```python
def armstrong(n):
    digits = str(n)
    return sum(int(d) ** len(digits) for d in digits) == n


print(armstrong(153), armstrong(154), armstrong(1634))  # True False True
```

Every one-digit nonnegative number passes because its exponent is one. For two digits the exponent changes to two: 12 gives `1² + 2² = 5`, so it fails.
