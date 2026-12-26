---
slug: teaching-kids-day-115-two-array-intersection-algorithms
title: "Two Array Intersection Algorithms"
description: "How should duplicates affect an array intersection?"
date: 2021-03-14
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Array intersection, Sets, Multisets]
lesson:
  day: 115
  titleZh: "两数组相交算法"
  seconds: 1256
  youtube: "UHnIbBqLU5M"
  bilibili: https://www.bilibili.com/video/BV1EX4y137k8/
  helloacm: https://helloacm.com/teaching-kids-programming-two-array-intersection-algorithms/
  practice: https://leetcode.com/problems/intersection-of-two-arrays/
  related: [457, 6, 480]
---

How should duplicates affect an array intersection?

For `[2, 2, 3]` and `[2, 2, 4]` a set intersection contains just 2. If matches consume copies, the answer instead contains two twos.

For the second interpretation, keep counts from the first array and decrement one after each successful match. Sorting both arrays and [walking them together](/posts/teaching-kids-day-559-algorithms-to-find-minimum-common-value-of-two-sorted-arrays-binary-search-two-pointer-brute-force-hash-set-intersection) gives another way to enforce the same limit.

Intersecting [counters](/posts/teaching-kids-day-251-implement-the-counter-method-in-python) keeps the smaller frequency for each value. Expanding the result gives back a list with those multiplicities.

```python
from collections import Counter
a, b = Counter([2, 2, 3]), Counter([2, 2, 4])
print(list((a & b).elements()))  # [2, 2]
```

When the two arrays differ greatly in length, store the shorter one. For a distinct intersection, remove each successful match from the set. Later copies then cost a lookup without producing duplicate output.
