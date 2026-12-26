---
slug: teaching-kids-day-35-binary-and-decimal-conversion-algorithms
title: "Binary and Decimal Conversion Algorithms"
description: "Why do the remainders in decimal-to-binary conversion come out backwards?"
date: 2020-12-24
updated: 2026-12-26
tags: [Teaching Kids Programming, Bit manipulation, Binary numbers, Decimal numbers, Base conversion]
lesson:
  day: 35
  titleZh: "二进制和十进制数字的转换算法"
  seconds: 872
  youtube: "is-D9U5dTIk"
  bilibili: https://www.bilibili.com/video/BV1qV411b7F3/
  helloacm: https://helloacm.com/teaching-kids-programming-binary-and-decimal-conversion-algorithms/
  practice: https://leetcode.com/problems/convert-binary-number-in-a-linked-list-to-integer/
  related: [37, 646, 523]
---

Why do the remainders in decimal-to-binary conversion come out backwards?

Divide 13 repeatedly by 2. The remainders are 1, 0, 1, 1, starting with the units bit. Reverse them to get `1101`.

Read those bits from left to right, doubling the running value before adding each bit. The intermediate values 1, 3, 6 and 13 recover the starting number.

Doubling a binary prefix moves each digit one place left. Adding the new bit fills the space that opened up on the right.

```python
value = 0
for bit in "1101":
    value = 2 * value + int(bit)
print(value)  # 13
```

A [linked list](/posts/teaching-kids-day-39-the-linked-list-data-structure) with the most significant bit first lets us use exactly the same rule. Reading `1`, `0`, `1` gives running values 1, 2 and 5. We never need the length of the list.
