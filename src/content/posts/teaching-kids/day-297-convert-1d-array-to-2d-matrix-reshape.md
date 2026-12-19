---
slug: teaching-kids-day-297-convert-1d-array-to-2d-matrix-reshape
title: "Convert 1D Array to 2D Matrix (Reshape)"
description: "Can a single row of numbers fill a requested rectangle exactly?"
date: 2021-10-02
tags: [Teaching Kids Programming, Matrices]
lesson:
  day: 297
  titleZh: "把1维数组转换成2维矩阵"
  seconds: 468
  youtube: "eholNY2KgjQ"
  bilibili: https://www.bilibili.com/video/BV1qT4y1Z7hv/
  helloacm: https://helloacm.com/teaching-kids-programming-convert-1-d-array-to-2d-matrix-reshape-algorithm/
  leetcode: https://leetcode.com/problems/convert-1d-array-into-2d-array/
---

Can a single row of numbers fill a requested rectangle exactly?

Six numbers can fill two rows of three, but not four rows of two. Check `m × n` against the input length before building anything.

For a valid shape take consecutive slices of length `n`. With three columns, the item at flat index 4 belongs to row 1, column 1.
