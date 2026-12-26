---
slug: teaching-kids-day-646-introduction-to-twos-complement-storing-negative-numbers
title: "Introduction to Two's Complement (Storing Negative Numbers)"
description: "How can the same eight bits mean either 251 or -5?"
date: 2023-11-10
updated: 2026-12-26
tags: [Teaching Kids Programming, Bit manipulation, Two's complement, Signed integers, Binary numbers]
lesson:
  day: 646
  titleZh: "计算机中二进制补码简介(存储负整数)"
  seconds: 2223
  youtube: "6l6FnB_55-k"
  bilibili: https://www.bilibili.com/video/BV1Ec411z71X/
  xigua: https://www.ixigua.com/7305929966213038630
  helloacm: https://helloacm.com/teaching-kids-programming-introduction-to-twos-complement-storing-negative-numbers/
  practice: https://leetcode.com/problems/convert-a-number-to-hexadecimal/
  related: [37, 35]
---

How can the same eight bits mean either 251 or -5?

Write positive 5 as `00000101`, invert all eight bits and add one. The result `11111011` represents -5 in eight-bit two's complement. Read without a sign, the same pattern is 251.

Adding the patterns for 5 and -5 produces a [carry beyond eight bits](/posts/teaching-kids-day-257-add-two-big-integers-in-strings) and eight zeroes. The [fixed width](/posts/teaching-kids-day-134-reverse-bits-of-a-32-bit-integer) is essential.

Masking with 255 keeps exactly the lowest eight bits. It gives us the unsigned reading of the same pattern without relying on how a negative integer is printed.

```python
bits = (-5) & 255
print(format(bits, "08b"), bits, bits - 256)  # 11111011 251 -5
```

Interpreting the top bit as worth `-128` gives a second way to read the eight bits. The lower seven bits of `11111011` add to 123, so the signed value is `-128 + 123 = -5`.
