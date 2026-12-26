---
slug: teaching-kids-day-586-find-the-width-of-columns-of-a-grid-zip-function-matrix-transpose
title: "Find the Width of Columns of a Grid (Zip Function, Matrix Transpose)"
description: "A minus sign takes up a column position too."
date: 2023-04-17
updated: 2026-12-26
tags: [Teaching Kids Programming, Python, Matrices, Transposition, zip]
lesson:
  day: 586
  titleZh: "网格中列的宽度(zip函数, 矩阵转置)"
  seconds: 1003
  youtube: "WJ9Vqf1cAf4"
  bilibili: https://www.bilibili.com/video/BV1gg4y177Jk/
  xigua: https://www.ixigua.com/7225228108633702950
  helloacm: https://helloacm.com/teaching-kids-programming-find-the-width-of-columns-of-a-grid-zip-function-matrix-transpose/
  leetcode: https://leetcode.com/problems/find-the-width-of-columns-of-a-grid/
  related: [55, 59]
---

A minus sign takes up a column position too.

For rows `[-8, 21]` and `[104, -3]`, the first column needs three characters and the second needs two. Convert each integer to text before measuring its width.

Python's `zip(*grid)` supplies one column at a time. Check the width of zero, which still occupies one character.

The width of a negative entry includes its sign. Calling `str` before measuring the length handles the sign and the digit zero without any special arithmetic.

```python
grid = [[-8, 21], [104, -3]]
print([max(len(str(x)) for x in column) for column in zip(*grid)])  # [3, 2]
```

The widest values need not be in the same row. For `[[123, 4], [5, -67]]` the two column widths are both three. Measuring just the longest-looking row would miss one of them.
