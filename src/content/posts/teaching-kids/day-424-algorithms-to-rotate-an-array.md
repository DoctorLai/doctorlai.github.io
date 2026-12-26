---
slug: teaching-kids-day-424-algorithms-to-rotate-an-array
title: "Algorithms to Rotate an Array"
description: "Rotating a list is a change of starting position, not a sort."
date: 2022-03-17
updated: 2026-12-26
tags: [Teaching Kids Programming, Arrays, Array rotation, Slicing, Modular arithmetic]
lesson:
  day: 424
  titleZh: "旋转数组的算法"
  seconds: 1060
  youtube: "VupZui9x51I"
  bilibili: https://www.bilibili.com/video/BV1CT4y1U7VT/
  xigua: https://www.ixigua.com/7076202667973804558
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-rotate-an-array/
  leetcode: https://leetcode.com/problems/rotate-array/
  related: [631, 181]
---

Rotating a list is a change of starting position, not a sort.

To rotate `[1, 2, 3, 4, 5]` right by two, split just before 4 and put the suffix first. Seven steps produce the same result because five steps make a [full turn](/posts/teaching-kids-day-249-rot13-string-cipher-algorithm-in-python).

For an in-place version [reverse everything](/posts/teaching-kids-day-4-reversing-a-list-using-stack), reverse the first two items, then reverse the rest. Trace all three reversals.

A slice is a convenient reference for the in-place version. Reduce the shift first, taking care not to divide by zero for an empty list.

```python
def rotate(a, k):
    if not a:
        return []
    k %= len(a)
    return a[-k:] + a[:-k]


print(rotate([1, 2, 3, 4, 5], 7))  # [4, 5, 1, 2, 3]
```

Rotations add. Moving a five-item list right by two and then by three must restore the input. That test catches a shift that accidentally duplicates an item at the join.
