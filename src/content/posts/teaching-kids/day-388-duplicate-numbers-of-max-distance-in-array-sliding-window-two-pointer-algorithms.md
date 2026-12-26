---
slug: teaching-kids-day-388-duplicate-numbers-of-max-distance-in-array-sliding-window-two-pointer-algorithms
title: "Duplicate Numbers of Max Distance in Array (Sliding Window/Two Pointer Algorithms)"
description: "How far back must we look for a nearby duplicate?"
date: 2022-01-19
updated: 2026-12-26
tags: [Teaching Kids Programming, Sliding window, Arrays, Duplicate detection, Two pointers]
lesson:
  day: 388
  titleZh: "数组中最大距离的重复数(滑动窗口/双指针算法)"
  seconds: 1307
  youtube: "Djr9FiiQH24"
  bilibili: https://www.bilibili.com/video/BV1C5411f7UL/
  xigua: https://www.ixigua.com/7055049281287225864
  helloacm: https://helloacm.com/teaching-kids-programming-duplicate-numbers-of-max-distance-in-array-sliding-window-two-pointer-algorithms/
  leetcode: https://leetcode.com/problems/contains-duplicate-ii/
  related: [355, 485, 486]
---

How far back must we look for a nearby duplicate?

In `[1, 2, 3, 1]`, the two ones are three indices apart. A limit of two rejects the pair; a limit of three accepts it.

Keep the last index for each number and compare before overwriting it. Alternatively keep a set containing just the previous `k` positions.

The [dictionary](/posts/teaching-kids-day-298-introduction-to-hash-function) holds the most recent index, so a successful lookup automatically gives the nearest earlier copy. A limit of zero cannot match two distinct positions.

```python
def nearby(a, k):
    last = {}
    for i, x in enumerate(a):
        if x in last and i - last[x] <= k:
            return True
        last[x] = i
    return False


print(nearby([1, 2, 3, 1], 2), nearby([1, 2, 3, 1], 3))  # False True
```

For `[5, 1, 5, 5]` and a distance limit of one, the first two fives are too far apart. Updating the saved index to 2 lets the final 5 find its neighbour at once.
