---
slug: teaching-kids-day-81-compute-the-hamming-distance-of-two-integers-math
title: "Compute the Hamming Distance of Two Integers (Math)"
description: "Each differing bit contributes exactly one to the Hamming distance."
date: 2021-02-08
updated: 2026-12-26
tags: [Teaching Kids Programming, Bit manipulation, Hamming distance, XOR, Set bits]
lesson:
  day: 81
  titleZh: "计算两整数的汉明距离的算法"
  seconds: 715
  youtube: "CxXWO-vUroU"
  bilibili: https://www.bilibili.com/video/BV1Dr4y1P7w7/
  helloacm: https://helloacm.com/teaching-kids-programming-compute-the-hamming-distance-of-two-integers/
  leetcode: https://leetcode.com/problems/minimum-bit-flips-to-convert-number/
  related: [589, 79]
---

Each differing bit contributes exactly one to the Hamming distance.

Write 9 as `1001` and 5 as `0101`. [XOR](/posts/teaching-kids-day-83-find-the-single-number-in-array) gives `1100`, marking just the positions where the inputs disagree. Counting the two ones gives the minimum number of bit flips.

Try the same calculation with a number and itself. Why is ordinary subtraction a poor way to measure this distance?

The numbers 7 and 8 are neighbours on the number line. [In binary](/posts/teaching-kids-day-35-binary-and-decimal-conversion-algorithms), however, moving from `0111` to `1000` changes every one of the four positions.

```python
print((7 ^ 8).bit_count())  # 4
```

A set bit in the XOR identifies a position where a flip is unavoidable. Flipping it once fixes that position without disturbing any other. Counting those bits therefore gives the minimum number of flips.
