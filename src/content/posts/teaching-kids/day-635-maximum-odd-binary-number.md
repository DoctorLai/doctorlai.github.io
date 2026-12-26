---
slug: teaching-kids-day-635-maximum-odd-binary-number
title: "Maximum Odd Binary Number"
description: "A binary number is odd precisely when its last bit is one."
date: 2023-10-06
updated: 2026-12-26
tags: [Teaching Kids Programming, Bit manipulation, Binary numbers, Parity, Greedy algorithms]
lesson:
  day: 635
  titleZh: "最大奇数二进制"
  seconds: 487
  youtube: "MNlhxQXuU4g"
  bilibili: https://www.bilibili.com/video/BV1Au4y1s7ms/
  xigua: https://www.ixigua.com/7288324528063808037
  helloacm: https://helloacm.com/teaching-kids-programming-maximum-odd-binary-number/
  leetcode: https://leetcode.com/problems/maximum-odd-binary-number/
  related: [225, 628]
---

A binary number is odd precisely when its last bit is one.

For the digits of `0101`, reserve a 1 for the final place. Move the other 1 as far left as possible and put the zeroes between them. The greatest odd arrangement is `1001`.

With just one 1 the earlier positions must all be zero. Preserving every bit may require leading zeroes.

A quick way to build the answer is to [count the two symbols](/posts/teaching-kids-day-350-counting-sort-algorithm-in-python). We spend one of the ones at the end and put every other one before the zeroes.

```python
s = "0101"
ones = s.count("1")
print("1" * (ones - 1) + "0" * s.count("0") + "1")  # 1001
```

Once we reserve the final bit, exchanging any earlier `01` for `10` increases the value. The 1 doubles its contribution by [moving one place left](/posts/teaching-kids-day-35-binary-and-decimal-conversion-algorithms). When no such exchange remains, the prefix is as large as possible.
