---
slug: teaching-kids-day-655-linear-algebra-using-matrix-to-solve-equations-of-x-and-y-math
title: "Linear Algebra: Using Matrix to Solve Equations of X and Y (Math)"
description: "When do two linear equations determine one pair of unknowns?"
date: 2023-12-10
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Linear algebra, Matrices, Linear equations]
lesson:
  day: 655
  titleZh: "线性代数: 用矩阵相乘来解二元一次方程(数学)"
  seconds: 929
  youtube: "0t0PPsDRvGg"
  bilibili: https://www.bilibili.com/video/BV1oa4y1274q/
  xigua: https://www.ixigua.com/7321428600211636748
  helloacm: https://helloacm.com/teaching-kids-programming-linear-algebra-using-matrix-to-solve-equations-of-x-and-y/
  practice: https://leetcode.com/problems/solve-the-equation/
  related: [324, 279]
---

When do two linear equations determine one pair of unknowns?

Use `2x + y = 7` and `x - y = 2`. Adding the rows removes y, leaving `3x = 9`. Substitution gives `x = 3` and `y = 1`.

The coefficient matrix has determinant -3, so it has an inverse. Replace the second row by twice the first and explain why the inverse no longer exists.

Doubling the first row gives `4x + 2y = 14`, which adds no new information. The two equations now describe the same line. Changing just the 14 to 15 would instead give two parallel lines and no solution.

After solving, substitute the pair back into **both** original equations. For example, `x = 2, y = 3` gives 7 in the first equation but gives `-1` in the second. Checking a single row would accept it.
