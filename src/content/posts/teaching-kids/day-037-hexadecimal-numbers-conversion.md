---
slug: teaching-kids-day-37-hexadecimal-numbers-conversion
title: "Hexadecimal Numbers Conversion"
description: "A hexadecimal digit is a short name for four binary digits."
date: 2020-12-26
updated: 2026-12-28
tags: [Teaching Kids Programming, Bit manipulation, Hexadecimal, Binary numbers, Base conversion]
lesson:
  day: 37
  titleZh: "十六进制转换"
  seconds: 1179
  youtube: "P9ZS37NXhAY"
  bilibili: https://www.bilibili.com/video/BV165411H7jt/
  helloacm: https://helloacm.com/teaching-kids-programming-hexadecimal-numbers-conversion/
  practice: https://leetcode.com/problems/convert-a-number-to-hexadecimal/
  related: [646, 35, 145]
---

A hexadecimal digit is a short name for four binary digits.

Divide 254 by 16. The quotient is 15 and the remainder is 14, written `F` and `E`. Reading `FE` back gives `15 × 16 + 14`.

Write the same number as `1111 1110`. Converting one group at a time explains why [powers of two](/posts/teaching-kids-day-75-algorithms-of-power-of-two) fit hexadecimal so neatly.

Python can check both directions of the conversion. The width in the binary format pads a small number with zeroes without changing its value.

```python
n = int("FE", 16)
print(n, format(n, "08b"), format(n, "X"))  # 254 11111110 FE
```

Try converting `0x20` by hand. The left digit is worth two groups of sixteen, so the value is 32. The zero on the right matters just as much as the zero in decimal 20.
