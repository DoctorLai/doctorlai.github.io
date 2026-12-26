---
slug: teaching-kids-day-246-square-matrix-diagonal-sum
title: "Square Matrix Diagonal Sum"
description: "The two diagonals of a square sometimes visit the same cell."
date: 2021-07-23
updated: 2026-12-26
tags: [Teaching Kids Programming, Matrices, Diagonals, Square matrices, Double counting]
lesson:
  day: 246
  titleZh: "方形矩阵对角线之和"
  seconds: 574
  youtube: "RWtCkcx2WgM"
  bilibili: https://www.bilibili.com/video/BV17q4y1X7HS/
  helloacm: https://helloacm.com/teaching-kids-programming-square-matrix-diagonal-sum/
  leetcode: https://leetcode.com/problems/matrix-diagonal-sum/
  related: [55, 265]
---

The two diagonals of a square sometimes visit the same cell.

For row `r` in an `n` by `n` matrix, the columns are `r` and `n - 1 - r`. In a three-by-three grid filled with 1 through 9, the diagonal sums are both 15.

The middle 5 belongs to both, so [subtract it once](/posts/teaching-kids-day-588-sum-the-multiples-in-a-range-using-venn-diagram-math-and-bruteforce-algorithm) to get 25. Even-sized squares have no shared centre.

A [set of coordinates](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) automatically merges the two visits to the centre. A small square makes it easy to compare the result with a drawing.

```python
grid = [[1, 2, 3], [4, 5, 6], [7, 8, 9]]
cells = {(i, i) for i in range(3)} | {(i, 2 - i) for i in range(3)}
print(sum(grid[r][c] for r, c in cells))  # 25
```

For a four-by-four matrix the two diagonals touch eight distinct cells. For five by five they touch nine. An overlap requires a row index equal to its own mirror, which only happens at an odd-sized centre.
