---
slug: teaching-kids-day-554-maximum-count-of-positive-integer-and-negative-integer-in-sorted-array-binary-search-algorithm
title: "Maximum Count of Positive Integer and Negative Integer in Sorted Array (Binary Search Algorithm)"
description: "Zeroes in the middle of a sorted array belong to neither sign count."
date: 2023-01-08
updated: 2026-12-26
tags: [Teaching Kids Programming, Binary search, Sorted arrays, Upper bound, Lower bound]
lesson:
  day: 554
  titleZh: "排序数组中正整数和负整数的最大计数(二分查找算法)"
  seconds: 1168
  youtube: "hWync0xyGqg"
  bilibili: https://www.bilibili.com/video/BV1EA411o7k8/
  xigua: https://www.ixigua.com/7188854450239799847
  helloacm: https://helloacm.com/teaching-kids-programming-maximum-count-of-positive-integer-and-negative-integer-in-sorted-array/
  leetcode: https://leetcode.com/problems/maximum-count-of-positive-integer-and-negative-integer/
  related: [196, 559]
---

Zeroes in the middle of a sorted array belong to neither sign count.

In `[-3, -1, 0, 0, 2]`, the first nonnegative index is 2 and the first positive index is 4. There are two negative entries and one positive entry.

Search for those two boundaries separately. Subtract the second index from the length, then take the larger of the two counts.

Python's [two insertion searches](/posts/teaching-kids-day-321-find-insertion-point-in-sorted-list-via-bisect-left-or-bisect-right) put a boundary on each side of the zeroes. No special branch is needed if there are no zeroes at all.

```python
from bisect import bisect_left, bisect_right
a = [-3, -1, 0, 0, 2]
negative = bisect_left(a, 0)
positive = len(a) - bisect_right(a, 0)
print(negative, positive, max(negative, positive))  # 2 1 2
```

For `[-3, -1, 0, 0, 6]`, the zero block occupies indices 2 and 3. Its two boundaries tell us there are two negatives and one positive. The larger count is two.
