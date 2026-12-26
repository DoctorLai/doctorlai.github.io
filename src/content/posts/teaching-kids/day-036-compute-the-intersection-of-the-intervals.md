---
slug: teaching-kids-day-36-compute-the-intersection-of-the-intervals
title: "Compute the Intersection of the Intervals"
description: "An intersection starts at the later start and ends at the earlier end."
date: 2020-12-25
updated: 2026-12-26
tags: [Teaching Kids Programming, Two pointers, Intervals, Intersection, Sorted lists]
lesson:
  day: 36
  titleZh: "求线段区间相交的算法"
  seconds: 814
  youtube: "_DWRhfMRnDQ"
  bilibili: https://www.bilibili.com/video/BV1hT4y1K7hG/
  helloacm: https://helloacm.com/teaching-kids-programming-compute-the-intersection-of-the-intervals/
  practice: https://leetcode.com/problems/interval-list-intersections/
  related: [193, 533, 469]
---

An intersection starts at the later start and ends at the earlier end.

For `[1, 5]` and `[3, 8]` that gives `[3, 5]`. Once the first interval ends, it cannot meet a later disjoint interval in the second list, so advance the first pointer.

Compare `[1, 3]` and `[3, 6]`. Whether they share a point depends on whether the endpoints are included.

An [inclusive interval](/posts/teaching-kids-day-524-count-days-spent-together-intersection-of-two-intervals-plus-line-sweep-algorithm) allows the answer to be a single point. For half-open intervals we would change the last comparison from `<=` to `<`.

```python
a, b = (1, 3), (3, 6)
start, end = max(a[0], b[0]), min(a[1], b[1])
print((start, end) if start <= end else None)  # (3, 3)
```

A long interval can take part in several answers. Against `[2, 9]`, the intervals `[1, 3]` and `[7, 12]` give `[2, 3]` and `[7, 9]`. Moving both pointers after the first match loses the second.
