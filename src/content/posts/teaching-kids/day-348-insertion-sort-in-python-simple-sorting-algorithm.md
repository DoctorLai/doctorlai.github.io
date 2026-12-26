---
slug: teaching-kids-day-348-insertion-sort-in-python-simple-sorting-algorithm
title: "Insertion Sort in Python (Simple Sorting Algorithm)"
description: "Insertion sort keeps a sorted prefix while reading new values one at a time."
date: 2021-12-03
updated: 2026-12-26
tags: [Teaching Kids Programming, Sorting, Insertion sort, Sorted prefixes, Python]
lesson:
  day: 348
  titleZh: "简单排序之插入排序算法 (Python)"
  seconds: 1789
  youtube: "wvX6bJ-pEaQ"
  bilibili: https://www.bilibili.com/video/BV1a44y1h7xz/
  xigua: https://www.ixigua.com/7037622973640999460
  helloacm: https://helloacm.com/teaching-kids-programming-insertion-sort-in-python-simple-sorting-algorithm/
  leetcode: https://leetcode.com/problems/sort-an-array/
  related: [346, 347]
---

Insertion sort keeps a sorted prefix while reading new values one at a time.

Insert 3 into `[1, 4, 6]`: save 3, shift 6 and 4 right, then write 3 into the gap. The prefix is now `[1, 3, 4, 6]`.

Shift only values strictly larger than the new one to preserve the order of ties. Try an input that is almost sorted.

The inner loop shifts a block of larger values one place right. Saving the incoming value first prevents the first shift from overwriting it.

```python
a = [1, 4, 6, 3]
x = a[-1]
i = len(a) - 1
while i > 0 and a[i - 1] > x:
    a[i] = a[i - 1]
    i -= 1
a[i] = x
print(a)  # [1, 3, 4, 6]
```

Stop shifting when the entry on the left is **equal** to the incoming one. [Inserting after earlier ties](/posts/teaching-kids-day-196-insertion-index-in-sorted-list-bisect-right) keeps their order. On an already sorted list each insertion then needs just one comparison.
