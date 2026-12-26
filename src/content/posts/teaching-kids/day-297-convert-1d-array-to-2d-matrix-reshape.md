---
slug: teaching-kids-day-297-convert-1d-array-to-2d-matrix-reshape
title: "Convert 1D Array to 2D Matrix (Reshape)"
description: "Can a single row of numbers fill a requested rectangle exactly?"
date: 2021-10-02
updated: 2026-12-26
tags: [Teaching Kids Programming, Matrices, Arrays, Reshaping, Index mapping]
lesson:
  day: 297
  titleZh: "把1维数组转换成2维矩阵"
  seconds: 468
  youtube: "eholNY2KgjQ"
  bilibili: https://www.bilibili.com/video/BV1qT4y1Z7hv/
  helloacm: https://helloacm.com/teaching-kids-programming-convert-1-d-array-to-2d-matrix-reshape-algorithm/
  leetcode: https://leetcode.com/problems/convert-1d-array-into-2d-array/
  related: [61, 55]
---

Can a single row of numbers fill a requested rectangle exactly?

Six numbers can fill two rows of three, but not four rows of two. Check `m × n` against the input length before building anything.

For a valid shape take [consecutive slices](/posts/teaching-kids-day-22-list-in-python) of length `n`. With three columns, the item at flat index 4 belongs to row 1, column 1.

Slicing at multiples of the width makes every row start in the right place. Check the total length first so that the final slice cannot silently produce a short row.

```python
data = list(range(6))
rows, cols = 2, 3
assert len(data) == rows * cols
print([data[i:i + cols] for i in range(0, len(data), cols)])  # [[0, 1, 2], [3, 4, 5]]
```

Reshape `[1, 2, 3, 4, 5, 6]` into two rows of three, then into three rows of two. The position of 4 changes, but reading either matrix one row at a time recovers the same six values.
