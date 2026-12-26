---
slug: teaching-kids-day-276-longest-zero-sublist-sum-via-prefix-sum
title: "Longest Zero Sublist Sum via Prefix Sum"
description: "A repeated running total marks a stretch whose sum is zero."
date: 2021-09-03
updated: 2026-12-26
tags: [Teaching Kids Programming, Prefix sums, Zero sum, Subarrays, Hash tables]
lesson:
  day: 276
  titleZh: "前缀和算法计算最长零和子列表"
  seconds: 1710
  youtube: "RJWPy9ls4Io"
  bilibili: https://www.bilibili.com/video/BV1Wq4y1T7Fk/
  helloacm: https://helloacm.com/teaching-kids-programming-longest-zero-sublist-sum-via-prefix-sum/
  practice: https://leetcode.com/problems/contiguous-array/
  related: [38, 277]
---

A repeated running total marks a stretch whose sum is zero.

For `[1, 1, -1, -1, 1]`, the [prefix totals](/posts/teaching-kids-day-155-implement-the-accumulate-function-in-python) including the starting zero are `0, 1, 2, 1, 0, 1`. The two zeroes are four positions apart.

Store the first position of each total. Replacing it with a later occurrence can only shorten any future interval ending at that same total.

The starting total of zero belongs to the boundary before the first entry. Recording it there lets a winning slice begin at the first item.

```python
first = {0: 0}
total = best = 0
for end, x in enumerate([1, 1, -1, -1, 1], 1):
    total += x
    start = first.setdefault(total, end)
    best = max(best, end - start)
print(best)  # 4
```

For a binary array, give a zero weight `-1` and a one weight `+1`. [Equal numbers of the two symbols](/posts/teaching-kids-day-551-check-if-there-is-a-path-with-equal-number-of-0s-and-1s-maze-recursion-memoization-dynamic-programming) then give a sum of zero. The repeated-total test finds the longest balanced stretch.
