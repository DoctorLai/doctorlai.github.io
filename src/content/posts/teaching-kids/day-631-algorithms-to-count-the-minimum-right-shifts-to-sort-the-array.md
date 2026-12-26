---
slug: teaching-kids-day-631-algorithms-to-count-the-minimum-right-shifts-to-sort-the-array
title: "Algorithms to Count the Minimum Right Shifts to Sort the Array"
description: "A rotation can repair a sorted sequence only if the circular order is already right."
date: 2023-09-18
updated: 2026-12-26
tags: [Teaching Kids Programming, Arrays, Array rotation, Sorted arrays, Minimum shifts]
lesson:
  day: 631
  titleZh: "对数组进行排序的最小右移的算法"
  seconds: 889
  youtube: "OKltpu1n4G0"
  bilibili: https://www.bilibili.com/video/BV14u41137tN/
  xigua: https://www.ixigua.com/7282486497972847139
  helloacm: https://helloacm.com/teaching-kids-programming-minimum-right-shifts-to-sort-the-array/
  leetcode: https://leetcode.com/problems/minimum-right-shifts-to-sort-the-array/
  related: [424, 237]
---

A rotation can repair a sorted sequence only if the circular order is already right.

In `[3, 4, 1, 2]`, the only downward step around the circle is from 4 to 1. Moving 1 to the front takes two right shifts.

Count the drop from the final value back to the first as well. Two drops cannot be repaired by choosing a different starting point.

For an already sorted array the only circular drop is the [return to the first value](/posts/teaching-kids-day-545-algorithms-to-check-a-circular-sentence). Reducing the shift count [modulo the length](/posts/teaching-kids-day-249-rot13-string-cipher-algorithm-in-python) turns a complete turn back into zero moves.

```python
a = [3, 4, 1, 2]
start = a.index(min(a))
rotated = a[start:] + a[:start]
print((-start) % len(a) if rotated == sorted(a) else -1)  # 2
```

If the smallest value is at index 1 of a five-entry list, a right shift moves it to index 2. It takes four right shifts to reach the front. One **left** shift would do the same job.
