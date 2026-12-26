---
slug: teaching-kids-day-335-remove-last-duplicate-entries-hash-table
title: "Remove Last Duplicate Entries (Hash Table)"
description: "Deleting the last copy of a repeated value is different from removing every duplicate."
date: 2021-11-18
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Duplicate removal, Last occurrence, Arrays]
lesson:
  day: 335
  titleZh: "去除数组中最后一个重复数字 (哈希表)"
  seconds: 607
  youtube: "oFifQnpeS_I"
  bilibili: https://www.bilibili.com/video/BV19341187x6/
  xigua: https://www.ixigua.com/7032042495571657252
  helloacm: https://helloacm.com/teaching-kids-programming-remove-last-duplicate-entries-hash-table/
  practice: https://leetcode.com/problems/contains-duplicate/
  related: [355, 660]
---

Deleting the last copy of a repeated value is different from removing every duplicate.

For `[3, 2, 3, 5, 3, 2]`, delete the final 3 and the final 2. The output is `[3, 2, 3, 5]`; the singleton 5 stays.

Count occurrences and record last positions in one scan. In the next scan skip an item only if both the repeated-value and last-position tests hold.

Another approach is to label the exact indices to remove. The [frequency check](/posts/teaching-kids-day-251-implement-the-counter-method-in-python) protects singletons, even though their only occurrence is technically also their last one.

```python
from collections import Counter
a = [3, 2, 3, 5, 3, 2]
freq = Counter(a)
last = {x: i for i, x in enumerate(a)}
print([x for i, x in enumerate(a) if freq[x] == 1 or last[x] != i])  # [3, 2, 3, 5]
```

Scan `[8, 8, 8]` from the right. Only the first 8 encountered in that direction should disappear. A rule that keeps [just one copy of every value](/posts/teaching-kids-day-326-remove-duplicates-from-sorted-array-via-two-pointer-algorithm) would remove two instead.
