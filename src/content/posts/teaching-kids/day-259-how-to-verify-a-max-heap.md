---
slug: teaching-kids-day-259-how-to-verify-a-max-heap
title: "How to Verify a Max Heap?"
description: "Which comparisons are enough to check an array representation of a max-heap?"
date: 2021-08-13
updated: 2026-12-26
tags: [Teaching Kids Programming, Heaps, Max-heaps, Arrays, Heap property]
lesson:
  day: 259
  titleZh: "验证最大堆算法"
  seconds: 848
  youtube: "xMii377Fzdw"
  bilibili: https://www.bilibili.com/video/BV19q4y1Q75Z/
  helloacm: https://helloacm.com/teaching-kids-programming-how-to-verify-a-max-heap/
  practice: https://leetcode.com/problems/kth-largest-element-in-an-array/
  related: [42, 566]
---

Which comparisons are enough to check an array representation of a max-heap?

In `[9, 7, 8, 2, 6]` the parent of index 4 is index 1. Its value 7 is at least 6, as required. Check each non-root index against `(i - 1) // 2`.

[Siblings](/posts/teaching-kids-day-122-sibling-node-in-a-binary-search-tree) do not have to be ordered. Swapping the 7 and 8 here still leaves a valid heap.

Checking from each child towards its parent avoids asking whether a right child exists. Every index after zero has exactly one parent to check.

```python
def is_heap(a):
    return all(a[(i - 1) // 2] >= a[i] for i in range(1, len(a)))


print(is_heap([9, 7, 8, 2, 6]), is_heap([9, 7, 8, 2, 10]))  # True False
```

A max-heap does not order siblings. In `[9, 4, 8]` both children pass their comparison with 9. The second largest value is 8, even though it sits after 4 in the array.
