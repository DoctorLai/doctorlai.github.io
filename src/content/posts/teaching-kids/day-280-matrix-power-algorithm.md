---
slug: teaching-kids-day-280-matrix-power-algorithm
title: "Matrix Power Algorithm"
description: "A matrix power applies the same transformation repeatedly."
date: 2021-09-09
updated: 2026-12-26
tags: [Teaching Kids Programming, Matrices, Matrix exponentiation, Linear transformations, Fibonacci numbers]
lesson:
  day: 280
  titleZh: "矩阵的N次方算法"
  seconds: 994
  youtube: "uPfNdd5Tnsc"
  bilibili: https://www.bilibili.com/video/BV11Q4y1y737/
  helloacm: https://helloacm.com/teaching-kids-programming-matrix-power-algorithm/
  practice: https://leetcode.com/problems/fibonacci-number/
  related: [279, 54, 3]
---

A matrix power applies the same transformation repeatedly.

The matrix with rows `[1, 1]` and `[1, 0]` sends a column `(a, b)` to `(a + b, a)`. Starting at `(1, 0)`, three applications yield `(3, 2)`.

Compute the fourth power by squaring the square. The identity matrix plays the role of 1 when the exponent is zero.

Test the transformation twice on `(1, 0)` and twice on `(0, 1)`. These two outputs give the columns of the squared matrix, so we can check the multiplication without expanding every expression.

To apply the transformation eight times, square its matrix to get two steps, square again for four and once more for eight. The intermediate powers also let us make ten steps by combining eight with two.
