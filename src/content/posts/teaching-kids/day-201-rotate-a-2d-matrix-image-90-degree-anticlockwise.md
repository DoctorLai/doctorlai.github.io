---
slug: teaching-kids-day-201-rotate-a-2d-matrix-image-90-degree-anticlockwise
title: "Rotate a 2D Matrix/Image 90 Degree AntiClockwise"
description: "Which reversal changes a clockwise matrix rotation into an anticlockwise one?"
date: 2021-06-08
updated: 2026-12-26
tags: [Teaching Kids Programming, Matrices, Anticlockwise rotation, Transposition, Vertical flip]
lesson:
  day: 201
  titleZh: "逆时针旋转矩阵算法"
  seconds: 1156
  youtube: "rSHyJikWIo8"
  bilibili: https://www.bilibili.com/video/BV1i64y167eM/
  helloacm: https://helloacm.com/teaching-kids-programming-rotate-a-2d-matrix-image-90-degree-anti-clockwise/
  practice: https://leetcode.com/problems/rotate-image/
  related: [200, 55]
---

Which reversal changes a clockwise matrix rotation into an anticlockwise one?

Transpose the matrix, then [reverse the order of its rows](/posts/teaching-kids-day-4-reversing-a-list-using-stack) instead of reversing the contents of each row. The old position `(r, c)` lands at `(n - 1 - c, r)` for a square of side `n`.

The old top-left corner should now be at the bottom left. Use a clockwise turn as an inverse test.

Compare the order of the operations with the clockwise version. Reversing the rows after the transpose sends the top-right 2 to the top left.

```python
grid = [[1, 2], [3, 4]]
columns = [list(row) for row in zip(*grid)]
print(columns[::-1])  # [[2, 4], [1, 3]]
```

A useful check is to turn a picture anticlockwise three times. It should match one clockwise turn, which is the direction requested in the linked exercise.
