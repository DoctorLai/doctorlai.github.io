---
slug: teaching-kids-day-440-check-if-an-array-is-consecutive-via-sorting-algorithm
title: "Check if an Array Is Consecutive via Sorting Algorithm"
description: "What makes a set of numbers consecutive after rearrangement?"
date: 2022-04-06
updated: 2026-12-26
tags: [Teaching Kids Programming, Sorting, Consecutive integers, Arrays, Duplicate detection]
lesson:
  day: 440
  titleZh: "通过排序检查数组是否连续"
  seconds: 325
  youtube: "p6UgH6I78Bw"
  bilibili: https://www.bilibili.com/video/BV1mr4y1p74c/
  xigua: https://www.ixigua.com/7083614789385060877
  helloacm: https://helloacm.com/teaching-kids-programming-check-if-an-array-is-consecutive-via-sorting-algorithm/
  leetcode: https://leetcode.com/problems/check-if-an-array-is-consecutive/
  related: [258, 68]
---

What makes a set of numbers consecutive after rearrangement?

Sort `[6, 4, 5, 3]` and check that each successive difference is exactly one. A zero difference signals a duplicate and a larger difference signals a gap.

Checking only the endpoints can be misleading. `[1, 2, 2, 4]` has the right range for four consecutive integers but is missing 3.

There is also a [set-based check](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph). Once duplicates are ruled out, four distinct integers spread over exactly four integer positions cannot leave a gap.

```python
def consecutive(a):
    return len(set(a)) == len(a) == max(a) - min(a) + 1


print(consecutive([6, 4, 5, 3]), consecutive([1, 2, 2, 4]))  # True False
```

Adding 10 to every entry shifts both endpoints by 10 without changing a single gap. A correct test should agree on `[-2, 0, -1]` and `[8, 10, 9]` even though only one list crosses zero.
