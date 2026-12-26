---
slug: teaching-kids-day-662-n-repeated-element-in-size-2n-array-hash-map-set
title: "N-Repeated Element in Size 2N Array (Hash Map/Set)"
description: "One value fills half the array and every other value appears just once."
date: 2024-01-28
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Arrays, Duplicate detection, Hash sets]
lesson:
  day: 662
  titleZh: "大小为2N的数组中的N重复元素(哈希表/集合)"
  seconds: 442
  youtube: "gFKsvT8IPWo"
  bilibili: https://www.bilibili.com/video/BV1pJ4m1t7WE/
  xigua: https://www.ixigua.com/7331741463984177664
  helloacm: https://helloacm.com/teaching-kids-programming-n-repeated-element-in-size-2n-array-hash-map-set/
  leetcode: https://leetcode.com/problems/n-repeated-element-in-size-2n-array/
  related: [664, 663, 665]
---

One value fills half the array and every other value appears just once.

In `[5, 1, 5, 2, 3, 5]`, we can stop at the second 5. A set of earlier values tells us that this is a repeat, and the promise tells us which repeat it must be.

Without the promise, finding the first duplicate would not necessarily identify the [most frequent number](/posts/teaching-kids-day-340-python-function-to-find-the-mode-in-an-array-most-frequent-number).

The promise about the input lets us replace a full [frequency table](/posts/teaching-kids-day-251-implement-the-counter-method-in-python) with a set. A second sighting is enough even when most of the array is still unread.

```python
def repeated(nums):
    seen = set()
    for x in nums:
        if x in seen:
            return x
        seen.add(x)
    return None


print(repeated([5, 1, 5, 2, 3, 5]))  # 5
```

A small example shows why the input promise matters. For `[4, 4, 7, 7, 7, 1]` the first repeat is 4, not 7. This list breaks the rule that every other value appears once.
