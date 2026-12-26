---
slug: teaching-kids-day-200-rotate-a-2d-matrix-image-90-degree-clockwise
title: "Rotate a 2D Matrix/Image 90 Degree Clockwise"
description: "A clockwise quarter turn sends the top row to the right edge."
date: 2021-06-07
updated: 2026-12-26
tags: [Teaching Kids Programming, Matrices, Clockwise rotation, Transposition, Horizontal flip]
lesson:
  day: 200
  titleZh: "顺时针旋转矩阵算法"
  seconds: 750
  youtube: "bYA4IjpINsg"
  bilibili: https://www.bilibili.com/video/BV1v44y167se/
  helloacm: https://helloacm.com/teaching-kids-programming-rotate-a-2d-matrix-image-90-degree-clockwise/
  leetcode: https://leetcode.com/problems/rotate-image/
  related: [201, 55]
---

A clockwise quarter turn sends the top row to the right edge.

In a square of side `n`, position `(r, c)` moves to `(c, n - 1 - r)`. Transpose first, then [reverse every row](/posts/teaching-kids-day-4-reversing-a-list-using-stack) to perform exactly those two coordinate changes.

Trace the top-left corner of a three-by-three grid. Repeat the rotation four times and the original layout should return.

Flipping the row order before transposing gives the same clockwise turn. The bottom-left 3 should land at the top left.

```python
grid = [[1, 2], [3, 4]]
print([list(row) for row in zip(*grid[::-1])])  # [[3, 1], [4, 2]]
```

A two-row, three-column picture needs three rows and two columns after a quarter turn. Its old bottom-left cell becomes the new top-left cell. This corner check also works when the picture is square.
