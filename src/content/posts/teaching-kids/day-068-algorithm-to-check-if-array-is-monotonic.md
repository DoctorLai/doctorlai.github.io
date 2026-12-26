---
slug: teaching-kids-day-68-algorithm-to-check-if-array-is-monotonic
title: "Algorithm to Check If Array is Monotonic"
description: "Equal neighbours tell us nothing about the direction of a sequence."
date: 2021-01-26
updated: 2026-12-26
tags: [Teaching Kids Programming, Arrays, Monotonicity, Adjacent comparisons, Linear scan]
lesson:
  day: 68
  titleZh: "单调数组的两种算法"
  seconds: 873
  youtube: "-OD_IihyxCc"
  bilibili: https://www.bilibili.com/video/BV1AK4y1s7VT/
  helloacm: https://helloacm.com/teaching-kids-programming-algorithm-to-check-if-array-is-monotonic/
  practice: https://leetcode.com/problems/monotonic-array/
  related: [349, 402, 440]
---

Equal neighbours tell us nothing about the direction of a sequence.

In `[4, 4, 2, 2, 1]` the first change is down and every later change agrees. Append 3 and we now have evidence of [both a decrease and an increase](/posts/teaching-kids-day-218-number-of-changing-directions).

Track those two facts separately. As soon as both are true the list cannot be monotonic, regardless of what follows.

The two `all` tests allow equal neighbours. For a list of one value there are no comparisons to fail, so both directions pass.

```python
values = [4, 4, 2, 2, 1]
pairs = list(zip(values, values[1:]))
print(all(a <= b for a, b in pairs) or all(a >= b for a, b in pairs))  # True
```

A constant list such as `[4, 4, 4]` is both nondecreasing and nonincreasing. Requiring exactly one of the two tests to succeed would incorrectly reject it.
