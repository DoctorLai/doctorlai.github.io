---
slug: teaching-kids-day-134-reverse-bits-of-a-32-bit-integer
title: "Reverse Bits of a 32-bit Integer"
description: "Reversing bits depends on the width of the representation."
date: 2021-04-02
updated: 2026-12-26
tags: [Teaching Kids Programming, Bit manipulation, Bit reversal, Bit shifts, Fixed-width integers]
lesson:
  day: 134
  titleZh: "反转32位整数位"
  seconds: 1180
  youtube: "AfMh1q00-zM"
  bilibili: https://www.bilibili.com/video/BV1jU4y1h7M4/
  helloacm: https://helloacm.com/teaching-kids-programming-reverse-bits-of-a-32-bit-integer/
  leetcode: https://leetcode.com/problems/reverse-bits/
  related: [35, 79]
---

Reversing bits depends on the width of the representation.

On eight bits, 6 is `00000110`, whose reversal is `01100000`, or 96. Reversing only the visible digits of `110` gives a very different answer.

For the 32-bit version take exactly 32 steps. Each step [shifts the result left](/posts/teaching-kids-day-523-concatenation-of-consecutive-binary-numbers), appends the input's lowest bit and shifts the input right.

Reversing twice at the same width should be an identity. Checking a number with many leading zeroes makes a lost bit much easier to spot.

```python
def reverse32(n):
    result = 0
    for _ in range(32):
        result = (result << 1) + (n & 1)
        n >>= 1
    return result


print(reverse32(1), reverse32(reverse32(6)))  # 2147483648 6
```

A quick width check is to reverse the integer 1. In eight bits it becomes 128, while in 32 bits it becomes `2^31`. Its [only set bit](/posts/teaching-kids-day-75-algorithms-of-power-of-two) travels to the far end of the chosen width.
