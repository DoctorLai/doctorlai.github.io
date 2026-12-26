---
slug: teaching-kids-day-437-largest-unique-number-via-hash-table-bucket-sorting-and-groupby
title: "Largest Unique Number via Hash Table, Bucket Sorting & GroupBy"
description: "What is the largest number that appears exactly once?"
date: 2022-04-03
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Frequency counting, Bucket sort, Unique elements]
lesson:
  day: 437
  titleZh: "通过哈希表、桶排序和 GroupBy 算法获得的最大唯一数"
  seconds: 760
  youtube: "fUrpn1lGIw4"
  bilibili: https://www.bilibili.com/video/BV1GT4y1v7JA/
  xigua: https://www.ixigua.com/7082511057063051812
  helloacm: https://helloacm.com/teaching-kids-programming-largest-unique-number-via-hash-table-bucket-sorting-and-groupby-algorithms/
  leetcode: https://leetcode.com/problems/largest-unique-number/
  related: [241, 138]
---

What is the largest number that appears exactly once?

In `[8, 8, 7, 5, 5, 2]`, the maximum value 8 fails the uniqueness test. Seven passes and beats the other singleton, 2.

A counter stores frequencies by value. With a small range use [buckets](/posts/teaching-kids-day-350-counting-sort-algorithm-in-python); with a sorted array inspect the lengths of [consecutive groups](/posts/teaching-kids-day-154-using-groupby-algorithm-to-compress-string). All three approaches must handle an input with no singletons.

There is no need to sort the singletons if we need just the largest one. A generator feeds qualifying values directly to `max`.

```python
from collections import Counter
counts = Counter([8, 8, 7, 5, 5, 2])
print(max((x for x, count in counts.items() if count == 1), default=-1))  # 7
```

For `[8, 8, 6, 4, 4]`, scan the buckets from the largest value down. The count for 8 is two, the count for 7 is zero and the count for 6 is one. We can stop at 6.
