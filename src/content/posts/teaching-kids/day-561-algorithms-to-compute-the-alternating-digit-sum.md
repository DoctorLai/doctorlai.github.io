---
slug: teaching-kids-day-561-algorithms-to-compute-the-alternating-digit-sum
title: "Algorithms to Compute the Alternating Digit Sum"
description: "An alternating digit sum assigns the first plus sign to the most significant digit."
date: 2023-01-29
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Decimal digits, Alternating sums, Sign changes]
lesson:
  day: 561
  titleZh: "计算交替数字和的算法"
  seconds: 857
  youtube: "EciOKlZ-hxw"
  bilibili: https://www.bilibili.com/video/BV1NM4y1X7vf/
  xigua: https://www.ixigua.com/7196014955395875328
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-compute-the-alternating-digit-sum/
  leetcode: https://leetcode.com/problems/alternating-digit-sum/
  related: [11, 564]
---

An alternating digit sum assigns the first plus sign to the most significant digit.

For 521 the result is `5 - 2 + 1 = 4`. Reading from the left makes the sign change easy: start at one and negate it after each digit.

A remainder loop reads from the right. Compare 12 with 123 to see why that approach must account for whether the [length is even or odd](/posts/teaching-kids-day-344-algorithms-to-count-numbers-with-odd-number-of-digits).

Reading the digits as text keeps the most significant one first. The index selects the sign, independently of the value of the digit itself.

```python
digits = list(map(int, "521"))
print(sum(digits[::2]) - sum(digits[1::2]))  # 4
```

Appending a zero on the right should leave the result unchanged. In `5210`, the earlier signs stay fixed and the new term is minus zero. This catches a sign rule that starts at the wrong end.
