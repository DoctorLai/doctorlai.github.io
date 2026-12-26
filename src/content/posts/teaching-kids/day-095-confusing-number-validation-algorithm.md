---
slug: teaching-kids-day-95-confusing-number-validation-algorithm
title: "Confusing Number Validation Algorithm"
description: "Turning a number upside down changes both its digits and their order."
date: 2021-02-22
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Digit rotation, Confusing numbers, Validation]
lesson:
  day: 95
  titleZh: "令人困惑的数字判断算法"
  seconds: 758
  youtube: "u6GTvgS0SzQ"
  bilibili: https://www.bilibili.com/video/BV1zp4y1n7GM/
  helloacm: https://helloacm.com/teaching-kids-programming-confusing-number-validation-algorithm/
  practice: https://leetcode.com/problems/confusing-number/
  related: [555]
---

Turning a number upside down changes both its digits and their order.

On a display where 6 and 9 exchange places, 10 becomes 01, which represents 1. The number 69 becomes 69 again, so it is not confusing.

Take [digits from the right](/posts/teaching-kids-day-11-compute-the-sum-of-the-digits-using-three-methods), map each rotated digit and append it to a new number. Reject an unmappable digit before comparing the result with the original.

In a rotation, reversing the order and changing the digit shapes are separate operations. Doing just the second would incorrectly turn 69 into 96.

```python
turn = {"0": "0", "1": "1", "6": "9", "8": "8", "9": "6"}
s = "69"
print("".join(turn[d] for d in reversed(s)))  # 69
```

Leading zeroes disappear when the rotated digits become a number. Turning 10 upside down gives the digits `01`, worth 1. Turning 11 gives 11 again, so only the first example counts as confusing.
