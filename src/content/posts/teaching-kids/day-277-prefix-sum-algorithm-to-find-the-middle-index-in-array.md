---
slug: teaching-kids-day-277-prefix-sum-algorithm-to-find-the-middle-index-in-array
title: "Prefix Sum Algorithm to Find the Middle Index in Array"
description: "What does the middle index exclude from the sum on each side?"
date: 2021-09-04
updated: 2026-12-26
tags: [Teaching Kids Programming, Prefix sums, Equilibrium index, Arrays, Running totals]
lesson:
  day: 277
  titleZh: "前缀和算法计算数组中间索引"
  seconds: 821
  youtube: "BxKgX-6zY_M"
  bilibili: https://www.bilibili.com/video/BV123411i7wJ/
  helloacm: https://helloacm.com/teaching-kids-programming-prefix-sum-algorithm-to-find-the-middle-index-in-array/
  leetcode: https://leetcode.com/problems/find-the-middle-index-in-array/
  related: [396, 38, 276]
---

What does the middle index exclude from the sum on each side?

For `[2, 3, -1, 8, 4]`, the entries before 8 sum to 4 and the entry after it also contributes 4. At each index the right sum is the total minus the left sum and the current value.

Test equality before adding the current element to the left. Scanning from the front finds the leftmost answer.

A one-item array is a useful edge case because both sides are empty. Their sums are both zero, whatever the middle item is.

```python
def pivot(a):
    left, right = 0, sum(a)
    for i, x in enumerate(a):
        right -= x
        if left == right:
            return i
        left += x
    return -1


print(pivot([2, 3, -1, 8, 4]), pivot([99]))  # 3 0
```

More than one position may balance the sums. In `[0, 0, 0]` every position works. Searching from left to right and [stopping at the first success](/posts/teaching-kids-day-301-first-number-equal-or-larger-than-target-using-next-function) returns the required leftmost one.
