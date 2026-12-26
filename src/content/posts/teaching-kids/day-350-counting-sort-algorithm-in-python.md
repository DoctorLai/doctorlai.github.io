---
slug: teaching-kids-day-350-counting-sort-algorithm-in-python
title: "Counting Sort Algorithm in Python"
description: "When the range is small, counting can replace comparisons."
date: 2021-12-05
updated: 2026-12-26
tags: [Teaching Kids Programming, Sorting, Counting sort, Frequency counting, Python]
lesson:
  day: 350
  titleZh: "统计排序算法 (Counting Sort)"
  seconds: 936
  youtube: "4e_auZTN5gg"
  bilibili: https://www.bilibili.com/video/BV1VY411x755/
  xigua: https://www.ixigua.com/7038305711876473352
  helloacm: https://helloacm.com/teaching-kids-programming-counting-sort-algorithm-in-python/
  practice: https://leetcode.com/problems/sort-an-array/
  related: [577, 346]
---

When the range is small, counting can replace comparisons.

For `[3, 1, 3, 2, 1]`, [record two ones, one two and two threes](/posts/teaching-kids-day-251-implement-the-counter-method-in-python). Reading the buckets in order reconstructs the sorted list. Negative values can be shifted by the minimum before indexing.

Would a bucket for every possible value still make sense for just two numbers a billion apart?

With negative numbers the bucket for a value `x` sits at `x - minimum`. Add the minimum back when reading the counts or every value will be shifted.

```python
a = [-1, 2, -1, 0]
low = min(a)
counts = [0] * (max(a) - low + 1)
for x in a:
    counts[x - low] += 1
print([i + low for i, count in enumerate(counts) for _ in range(count)])  # [-1, -1, 0, 2]
```

Try just two values, 1 and a million. A bucket for every integer in between would use far more space than the input. Counting sort is a good fit when the range is small compared with the number of entries.
