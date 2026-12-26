---
slug: teaching-kids-day-321-find-insertion-point-in-sorted-list-via-bisect-left-or-bisect-right
title: "Find Insertion Point in Sorted List via bisect_left or bisect_right"
description: "What can two insertion positions tell us about duplicate values?"
date: 2021-11-01
updated: 2026-12-26
tags: [Teaching Kids Programming, Binary search, Sorted lists, bisect_left, bisect_right]
lesson:
  day: 321
  titleZh: "用bisect_left或bisect_right二分查找算法在有序列表中找到插入位置"
  seconds: 1194
  youtube: "Z_gAGvv2zcs"
  bilibili: https://www.bilibili.com/video/BV1ev411T7Bm/
  xigua: https://www.ixigua.com/7025645457728602632
  helloacm: https://helloacm.com/teaching-kids-programming-find-insertion-point-in-sorted-list-via-bisect_left-or-bisect_right/
  practice: https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/
  related: [196, 301, 554]
---

What can two insertion positions tell us about duplicate values?

In `[1, 2, 2, 2, 4]`, `bisect_left` places another 2 at index 1 while `bisect_right` places it at index 4. The difference is the number of copies already present.

Search for 3 instead. Both boundaries now agree, giving an empty range without a [special absence test](/posts/teaching-kids-day-565-the-find-function-algorithm-for-a-list-tuple-in-python-find-vs-index).

To [count values in a closed interval](/posts/teaching-kids-day-215-count-odd-numbers-in-an-interval-range), take the right boundary of the high key and subtract the left boundary of the low key. This includes duplicates at both ends.

```python
from bisect import bisect_left, bisect_right
values = [1, 2, 2, 3, 4, 4, 7]
print(bisect_right(values, 4) - bisect_left(values, 2))  # 5
```

To report the last occurrence, subtract one from the right insertion point. Check that the left and right points differ first. Otherwise that subtraction can point to a smaller, unrelated value.
