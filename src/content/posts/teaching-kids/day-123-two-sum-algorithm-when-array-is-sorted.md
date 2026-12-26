---
slug: teaching-kids-day-123-two-sum-algorithm-when-array-is-sorted
title: "Two Sum Algorithm when Array is Sorted"
description: "Sorted order tells us which end of a pair to move."
date: 2021-03-22
updated: 2026-12-26
tags: [Teaching Kids Programming, Two pointers, Two Sum, Sorted arrays, Linear scan]
lesson:
  day: 123
  titleZh: "有序数组的双和算法"
  seconds: 790
  youtube: "eYuOHQ8j8BQ"
  bilibili: https://www.bilibili.com/video/BV15f4y1t7kP/
  helloacm: https://helloacm.com/teaching-kids-programming-two-sum-algorithm-when-input-array-is-sorted/
  leetcode: https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/
  related: [119, 171, 266]
---

Sorted order tells us which end of a pair to move.

Look for 9 in `[1, 2, 4, 7, 11]`. The outer pair makes 12. Even the smallest value is too large a partner for 11, so discard 11. Now 1 and 7 make 8, so discard 1.

The remaining ends give 2 and 7. Convert the positions to one-based indices if the exercise requires them.

We can stop when the pointers meet because one entry cannot be [its own partner](/posts/teaching-kids-day-9-3-different-approaches-to-solve-two-sum-problem). Only the returned positions need the extra one.

```python
a = [1, 2, 4, 7, 11]
i, j = 0, len(a) - 1
while i < j and a[i] + a[j] != 9:
    if a[i] + a[j] < 9:
        i += 1
    else:
        j -= 1
print((i + 1, j + 1) if i < j else None)  # (2, 4)
```

If even the smallest entry plus the largest falls short, pairing that smallest entry with anything else will also fall short. That eliminates an entire row of possible pairs in one comparison.
