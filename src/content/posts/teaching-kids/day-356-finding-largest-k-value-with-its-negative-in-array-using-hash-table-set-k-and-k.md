---
slug: teaching-kids-day-356-finding-largest-k-value-with-its-negative-in-array-using-hash-table-set-k-and-k
title: "Finding Largest K Value with its Negative in Array using Hash Table/Set (K and -K)"
description: "Which largest magnitude occurs with both signs?"
date: 2021-12-10
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Opposite pairs, Hash sets, Arrays]
lesson:
  day: 356
  titleZh: "使用哈希表/集在数组中找到最大的 K 值及其负数(K 和 -K)"
  seconds: 343
  youtube: "Pao-HD589WA"
  bilibili: https://www.bilibili.com/video/BV18R4y1x7y8/
  xigua: https://www.ixigua.com/7040086369418674719
  helloacm: https://helloacm.com/teaching-kids-programming-finding-largest-k-value-with-its-negative-in-array-using-hash-table-set-k-and-k/
  practice: https://leetcode.com/problems/largest-positive-integer-that-exists-with-its-negative/
  related: [138, 119, 133]
---

Which largest magnitude occurs with both signs?

For `[-4, 2, -2, 4, 7]`, a lookup for -7 fails, but both 4 and -4 are present. A [set](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) gives a direct test for the opposite of each candidate.

If zero is allowed, decide whether it can pair with itself. The answer depends on whether the question asks for a positive value.

For the strictly positive version we can reject zero before checking the opposite sign. A default of -1 distinguishes a [failed search](/posts/teaching-kids-day-565-the-find-function-algorithm-for-a-list-tuple-in-python-find-vs-index) from a valid magnitude.

```python
values = {-4, 2, -2, 4, 7, 0}
print(max((x for x in values if x > 0 and -x in values), default=-1))  # 4
```

If 12 arrives before `-12`, the negative entry is the one that completes the pair. Check for the opposite on either kind of arrival and record the magnitude, or scan all positive candidates after building the set.
