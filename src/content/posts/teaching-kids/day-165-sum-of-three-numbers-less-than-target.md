---
slug: teaching-kids-day-165-sum-of-three-numbers-less-than-target
title: "Sum of Three Numbers Less than Target"
description: "A successful two-pointer comparison can count several triples at once."
date: 2021-05-03
updated: 2026-12-26
tags: [Teaching Kids Programming, Two pointers, Three Sum, Sorting, Triple counting]
lesson:
  day: 165
  titleZh: "三数小于目标之和"
  seconds: 864
  youtube: "XvfjloLRJFo"
  bilibili: https://www.bilibili.com/video/BV1Qy4y1s7XZ/
  helloacm: https://helloacm.com/teaching-kids-programming-sum-of-three-numbers-less-than-target/
  practice: https://leetcode.com/problems/3sum-smaller/
  related: [171, 124, 623]
---

A successful two-pointer comparison can count several triples at once.

In sorted `[-2, 0, 1, 3]`, fix -2 and require the total to be below 2. Pairing 0 with 3 works, so pairing 0 with the smaller 1 works too.

Add the distance between the [two pointers](/posts/teaching-kids-day-123-two-sum-algorithm-when-array-is-sorted) and advance the left one. If a sum is too large, move only the right pointer.

Compare the pointer count against all four triples on the small example. The triple containing -2, 1 and 3 is exactly on the boundary and must be excluded.

```python
from itertools import combinations
a = [-2, 0, 1, 3]
print(sum(sum(t) < 2 for t in combinations(a, 3)))  # 2
```

Fix the first value at 1 and suppose `1 + 3 + 8` is small enough. Every available value between 3 and 8 can replace 8. The gap between the pointers counts exactly those choices, including 8 itself.
