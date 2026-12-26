---
slug: teaching-kids-day-674-split-the-numbers-into-two-distinct-arrays-hash-map
title: "Split the Numbers into Two Distinct Arrays (Hash Map)"
description: "Can we split an even-length array into two equal halves with no duplicate inside either half?"
date: 2024-03-17
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Arrays, Frequency counting, Partitioning]
lesson:
  day: 674
  titleZh: "把数字分成两组唯一数字的数组(哈希表)"
  seconds: 468
  youtube: "4ULfNas-VUk"
  bilibili: https://www.bilibili.com/video/BV1FD421J78J/
  xigua: https://www.ixigua.com/7359896198066471459
  helloacm: https://helloacm.com/teaching-kids-programming-split-the-numbers-into-two-distinct-arrays/
  leetcode: https://leetcode.com/problems/split-the-array/
  related: [513, 239]
---

Can we split an even-length array into two equal halves with no duplicate inside either half?

A third copy of any value makes the task impossible: two halves can hold at most two copies. For `[1, 1, 2, 2, 3, 4]`, put a 1 and a 2 on each side, then distribute 3 and 4.

After separating every pair, the remaining singletons fill equal numbers of vacant places.

The even length takes care of the final split of the singletons. A [frequency check](/posts/teaching-kids-day-251-implement-the-counter-method-in-python) can reject an impossible input before we decide which singleton should go where.

```python
from collections import Counter


def can_split(nums):
    return len(nums) % 2 == 0 and all(n <= 2 for n in Counter(nums).values())


print(can_split([1, 1, 2, 3]), can_split([1, 1, 1, 2]))  # True False
```

Sorting gives another construction. Put [entries at even indices](/posts/teaching-kids-day-401-sort-even-and-odd-indices-independently-merge-and-sort-algorithm) into one half and entries at odd indices into the other. Two copies of a value are now neighbours, so one goes to each side.
