---
slug: teaching-kids-day-55-algorithm-to-transpose-a-matrix
title: "Algorithm to Transpose a Matrix"
description: "Transposition swaps two coordinates, even when the matrix is not square."
date: 2021-01-13
updated: 2026-12-26
tags: [Teaching Kids Programming, Matrices, Transposition, Rows and columns, Index mapping]
lesson:
  day: 55
  titleZh: "矩阵转置的算法"
  seconds: 1112
  youtube: "YTxTyVbcTEQ"
  bilibili: https://www.bilibili.com/video/BV1CA411H7q9/
  helloacm: https://helloacm.com/teaching-kids-programming-algorithm-to-transpose-a-matrix/
  leetcode: https://leetcode.com/problems/transpose-matrix/
  related: [586, 200, 246]
---

Transposition swaps two coordinates, even when the matrix is not square.

The rows `[1, 2, 3]` and `[4, 5, 6]` become three rows: `[1, 4]`, `[2, 5]`, `[3, 6]`. The value 3 moves from row 0, column 2 to row 2, column 0.

Allocate the new dimensions in reversed order. Applying the operation twice should restore every entry.

Unpacking the rows into [`zip`](/posts/teaching-kids-day-59-re-implement-the-zip-and-zip-longest-function-in-python) takes one item from each row at a time. The inner conversion gives ordinary lists instead of tuples.

```python
matrix = [[1, 2, 3], [4, 5, 6]]
print([list(column) for column in zip(*matrix)])  # [[1, 4], [2, 5], [3, 6]]
```

An uneven list of rows is a useful test of the input contract. With `[1, 2]` and `[3]`, ordinary `zip` silently drops the 2. A rectangular matrix rules out that surprise.
