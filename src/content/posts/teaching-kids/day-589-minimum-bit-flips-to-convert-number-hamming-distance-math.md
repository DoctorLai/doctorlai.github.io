---
slug: teaching-kids-day-589-minimum-bit-flips-to-convert-number-hamming-distance-math
title: "Minimum Bit Flips to Convert Number (Hamming Distance, Math)"
description: "Which bit positions need to change to turn 10 into 7?"
date: 2023-04-30
updated: 2026-12-26
tags: [Teaching Kids Programming, Bit manipulation, Hamming distance, XOR, Set bits]
lesson:
  day: 589
  titleZh: "转换数字的最小位翻转(汉明距离)"
  seconds: 1065
  youtube: "aRQEQyTuZHg"
  bilibili: https://www.bilibili.com/video/BV1pz4y1h77s/
  xigua: https://www.ixigua.com/7229087985877123636
  helloacm: https://helloacm.com/teaching-kids-programming-minimum-bit-flips-to-convert-number-hamming-distance/
  leetcode: https://leetcode.com/problems/minimum-bit-flips-to-convert-number/
  related: [81, 79]
---

Which bit positions need to change to turn 10 into 7?

In binary the numbers are `1010` and `0111`. Their [XOR](/posts/teaching-kids-day-83-find-the-single-number-in-array) is `1101`, with three set bits. Each one marks a disagreement that needs at least one flip.

Flipping each marked position once reaches the target, so the lower bound is achievable. Try numbers with different binary lengths by padding the shorter one with zeroes.

The XOR result is a useful picture of the work still to do. Display it with the same width as the two inputs before counting the marked positions.

```python
difference = 10 ^ 7
print(format(difference, "04b"), difference.bit_count())  # 1101 3
```

The highest set bit matters too. Going from 0 to 16 changes only one position even though the written [binary representation](/posts/teaching-kids-day-35-binary-and-decimal-conversion-algorithms) grows from one character to five. Leading zeroes do not count as extra flips.
