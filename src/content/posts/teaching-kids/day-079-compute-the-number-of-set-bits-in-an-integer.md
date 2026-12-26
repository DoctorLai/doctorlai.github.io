---
slug: teaching-kids-day-79-compute-the-number-of-set-bits-in-an-integer
title: "Compute the Number of Set Bits in an Integer"
description: "How can we count the ones in a binary number without examining all its zeroes?"
date: 2021-02-06
updated: 2026-12-26
tags: [Teaching Kids Programming, Bit manipulation, Hamming weight, Set bits, Bitwise AND]
lesson:
  day: 79
  titleZh: "整数二进制表示中1的数量"
  seconds: 946
  youtube: "DIBuAd6fbTQ"
  bilibili: https://www.bilibili.com/video/BV1cU4y1x7G3/
  helloacm: https://helloacm.com/teaching-kids-programming-compute-the-number-of-set-bits-in-an-integer/
  practice: https://leetcode.com/problems/number-of-1-bits/
  related: [238, 103, 75]
---

How can we count the ones in a [binary number](/posts/teaching-kids-day-35-binary-and-decimal-conversion-algorithms) without examining all its zeroes?

For 20 the bits are `10100`. Applying `n & (n - 1)` clears the lowest one, giving `10000`. Repeat once to reach zero.

The loop took two iterations, one per set bit. Compare that with shifting a nonnegative number right until its highest bit is gone.

Compare the bit-clearing loop with Python's built-in count. The value we save for comparison matters because the loop destroys its working copy.

```python
original = n = 20
count = 0
while n:
    n &= n - 1
    count += 1
print(count, original.bit_count())  # 2 2
```

Two numbers can have the same bit count but very different lengths. Both 3 and 1025 have two set bits. Clearing one at a time takes two passes for either value.
