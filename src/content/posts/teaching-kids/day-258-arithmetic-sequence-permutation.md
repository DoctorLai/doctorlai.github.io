---
slug: teaching-kids-day-258-arithmetic-sequence-permutation
title: "Arithmetic Sequence Permutation"
description: "Can we rearrange a list so every step has the same size?"
date: 2021-08-12
updated: 2026-12-26
tags: [Teaching Kids Programming, Sorting, Arithmetic progressions, Permutations, Adjacent differences]
lesson:
  day: 258
  titleZh: "等差数列排列"
  seconds: 742
  youtube: "Mpc7yLBBEZc"
  bilibili: https://www.bilibili.com/video/BV1Hh411B7Dv/
  helloacm: https://helloacm.com/teaching-kids-programming-arithmetic-sequence-permutation/
  practice: https://leetcode.com/problems/can-make-arithmetic-progression-from-sequence/
  related: [440, 368]
---

Can we rearrange a list so every step has the same size?

Sort `[7, 1, 5, 3]` into `[1, 3, 5, 7]`. The first gap is 2 and each later gap agrees. If a progression exists, ordering it from smallest to largest must reveal it.

An all-equal list is a valid progression with difference zero. Try a duplicate mixed with other values.

A repeated value forces a zero gap somewhere in sorted order. If the list also contains a different value, the gaps cannot all be zero.

```python
from itertools import pairwise
a = sorted([4, 2, 4, 6])
print([b - a for a, b in pairwise(a)])  # [2, 0, 2]
```

The smallest and largest entries can rule out an answer early. Four integers running from 2 to 12 would need three equal gaps totalling 10. No integer gap can do that.
