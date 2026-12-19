---
slug: teaching-kids-day-37-hexadecimal-numbers-conversion
title: "Hexadecimal Numbers Conversion"
description: "A hexadecimal digit is a short name for four binary digits."
date: 2020-12-26
tags: [Teaching Kids Programming, Bit manipulation]
lesson:
  day: 37
  titleZh: "十六进制转换"
  seconds: 1179
  youtube: "P9ZS37NXhAY"
  bilibili: https://www.bilibili.com/video/BV165411H7jt/
  helloacm: https://helloacm.com/teaching-kids-programming-hexadecimal-numbers-conversion/
  practice: https://leetcode.com/problems/convert-a-number-to-hexadecimal/
---

A hexadecimal digit is a short name for four binary digits.

Divide 254 by 16. The quotient is 15 and the remainder is 14, written `F` and `E`. Reading `FE` back gives `15 × 16 + 14`.

Write the same number as `1111 1110`. Converting one group at a time explains why powers of two fit hexadecimal so neatly.

Python can check both directions of the conversion. The width in the binary format pads a small number with zeroes without changing its value.

```python
n = int("FE", 16)
print(n, format(n, "08b"), format(n, "X"))  # 254 11111110 FE
```
