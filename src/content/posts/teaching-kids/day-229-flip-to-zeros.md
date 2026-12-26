---
slug: teaching-kids-day-229-flip-to-zeros
title: "Flip to Zeros"
description: "If one move flips an entire suffix, which position should we fix first?"
date: 2021-07-06
updated: 2026-12-26
tags: [Teaching Kids Programming, Greedy algorithms, Binary strings, Suffix flips, Parity]
lesson:
  day: 229
  titleZh: "翻转数字转换为零"
  seconds: 812
  youtube: "-zbssA-RggQ"
  bilibili: https://www.bilibili.com/video/BV14X4y1w7Ku/
  helloacm: https://helloacm.com/teaching-kids-programming-flip-to-zeros/
  practice: https://leetcode.com/problems/minimum-suffix-flips/
  related: [218, 589]
---

If one move flips an entire suffix, which position should we fix first?

Read `101` from the left. Flip from the first bit to get `010`, then from the second to get `001`, then from the last to get `000`.

Once earlier positions are fixed, a wrong current bit forces a flip here. Track the parity of past flips instead of rewriting every suffix.

A change of direction in the bit pattern forces a new flip. Imagine an extra zero before the first bit so that a leading 1 is counted too.

```python
from itertools import pairwise
bits = "101"
print(sum(a != b for a, b in pairwise("0" + bits)))  # 3
```

The linked exercise starts with zeroes and builds the target. A suffix flip undoes itself, so we can read any solution backwards. The minimum move count is the same in either direction.
