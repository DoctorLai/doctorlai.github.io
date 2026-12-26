---
slug: teaching-kids-day-465-gray-code-by-recursive-mirror-algorithm
title: "Gray Code by Recursive Mirror Algorithm"
description: "How can we double a Gray code while changing just one bit at each step?"
date: 2022-05-07
updated: 2026-12-26
tags: [Teaching Kids Programming, Recursion, Gray code, Binary numbers, Reflection]
lesson:
  day: 465
  titleZh: "格雷码 (Gray Code) 递归镜像算法"
  seconds: 1156
  youtube: "5ab64TYXbs8"
  bilibili: https://www.bilibili.com/video/BV1JS4y1b7kq/
  xigua: https://www.ixigua.com/7095307858438259208
  helloacm: https://helloacm.com/teaching-kids-programming-gray-code-by-recursive-mirror-algorithm/
  leetcode: https://leetcode.com/problems/gray-code/
  related: [81, 642]
---

How can we double a Gray code while changing just one bit at each step?

Begin with `0, 1`. Prefix the original order with 0 and the reversed order with 1. Joining the halves gives `00, 01, 11, 10`.

At the join, the old suffix is identical on both sides, so only the added bit changes. Check that the final word also differs from the first in one position.

To test a circular Gray code, include the step from the last word back to the first. Each [XOR](/posts/teaching-kids-day-83-find-the-single-number-in-array) should have [exactly one set bit](/posts/teaching-kids-day-75-algorithms-of-power-of-two).

```python
codes = [0b00, 0b01, 0b11, 0b10]
steps = zip(codes, codes[1:] + codes[:1])
print([(a ^ b).bit_count() for a, b in steps])  # [1, 1, 1, 1]
```

At the join between the two halves, the suffix stays the same because the second half starts with the last old word. The new leading bit is the only difference across that join.
