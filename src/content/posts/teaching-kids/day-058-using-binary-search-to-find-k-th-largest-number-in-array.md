---
slug: teaching-kids-day-58-using-binary-search-to-find-k-th-largest-number-in-array
title: "Using Binary Search to Find K-th Largest Number in Array"
description: "Can we search for a value even when the array is unsorted?"
date: 2021-01-16
updated: 2026-12-26
tags: [Teaching Kids Programming, Binary search, Order statistics, Arrays, Threshold counting]
lesson:
  day: 58
  titleZh: "二分查找算法求第K大数组元素"
  seconds: 998
  youtube: "MAqFlSQ7bYw"
  bilibili: https://www.bilibili.com/video/BV1Af4y1k7s6/
  helloacm: https://helloacm.com/teaching-kids-programming-using-binary-search-to-find-k-th-largest-number-in-array/
  leetcode: https://leetcode.com/problems/kth-largest-element-in-an-array/
  related: [190, 491]
---

Can we search for a value even when the array is unsorted?

For `[9, 1, 7, 7, 3]`, three values are at least 7 but only one is at least 8. The largest threshold met by three or more values is therefore 7, the third largest.

Binary search the integer thresholds. Each count still scans the array, so consider how a wide value range affects the cost.

Count elements, including repeated ones, rather than distinct values. On this input the second and third largest numbers are equal, which makes it a useful test of the threshold rule.

```python
values = [9, 1, 7, 7, 3]
print([sum(x >= t for x in values) for t in (7, 8)])  # [3, 1]
```

For any candidate `x`, count how many entries are at least `x`. If that count is below `k`, increasing `x` can only make it worse. That [one-way change](/posts/teaching-kids-day-56-binary-search-algorithm-to-find-first-bad-version) is what makes binary search possible.
