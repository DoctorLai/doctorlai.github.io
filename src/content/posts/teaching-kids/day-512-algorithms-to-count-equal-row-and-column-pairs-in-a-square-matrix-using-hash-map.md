---
slug: teaching-kids-day-512-algorithms-to-count-equal-row-and-column-pairs-in-a-square-matrix-using-hash-map
title: "Algorithms to Count Equal Row and Column Pairs in a Square Matrix using Hash Map"
description: "A matching row can contribute more than one row-column pair."
date: 2022-08-18
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Matrices, Row-column matching, Frequency counting]
lesson:
  day: 512
  titleZh: "使用哈希表统计矩阵相等行和列对的算法"
  seconds: 648
  youtube: "4WWcCDFGeKg"
  bilibili: https://www.bilibili.com/video/BV1Zg41167f3/
  xigua: https://www.ixigua.com/7133706763555045925
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-count-equal-row-and-column-pairs-using-hash-map/
  leetcode: https://leetcode.com/problems/equal-row-and-column-pairs/
  related: [625, 380, 262]
---

A matching row can contribute more than one row-column pair.

In the square with rows `[1, 2]` and `[2, 1]`, each column equals one row, so the count is two. In a two-by-two square filled with 1, every row matches every column, giving four.

Use tuples as [dictionary keys](/posts/teaching-kids-day-298-introduction-to-hash-function) and store [row frequencies](/posts/teaching-kids-day-251-implement-the-counter-method-in-python), then add the corresponding frequency for each column.

Python can turn the rows and columns into the same kind of key. When every entry is 1, looking up either column returns a count of two.

```python
from collections import Counter
grid = [[1, 1], [1, 1]]
rows = Counter(map(tuple, grid))
print(sum(rows[column] for column in zip(*grid)))  # 4
```

Writing digits side by side makes an unreliable key. Both `[1, 23]` and `[12, 3]` would become `123`. A tuple preserves the boundary between the two entries.
