---
slug: teaching-kids-day-196-insertion-index-in-sorted-list-bisect-right
title: "Insertion Index in Sorted List (bisect_right)"
description: "Where should a new value go if equal values must stay ahead of it?"
date: 2021-06-03
updated: 2026-12-26
tags: [Teaching Kids Programming, Binary search, Sorted lists, Upper bound, bisect_right]
lesson:
  day: 196
  titleZh: "有序列表中插入索引 (bisect_right)"
  seconds: 885
  youtube: "zEZiZUV9_4A"
  bilibili: https://www.bilibili.com/video/BV1Qg41137tE/
  helloacm: https://helloacm.com/teaching-kids-programming-insertion-index-in-sorted-list-bisect_right/
  practice: https://leetcode.com/problems/search-insert-position/
  related: [321, 301, 56]
---

Where should a new value go if equal values must stay ahead of it?

In `[1, 3, 3, 5]`, the right insertion point for 3 is index 3. Everything before that index is at most 3; everything from it onwards is greater.

When the [midpoint](/posts/teaching-kids-day-2-from-linear-search-to-binary-search-algorithm) equals the target, continue to the right. Compare with the left insertion point at index 1.

The two searches also locate the whole [run of equal values](/posts/teaching-kids-day-154-using-groupby-algorithm-to-compress-string). Their difference is zero for a key that does not appear.

```python
from bisect import bisect_left, bisect_right
a = [1, 3, 3, 5]
print([(bisect_left(a, x), bisect_right(a, x)) for x in (3, 4)])  # [(1, 3), (3, 3)]
```

For `[1, 4, 4, 8]`, inserting 4 at index 1 or 3 keeps the list sorted. A new passenger joining the back of the equal-priority group belongs at index 3, the right boundary.
