---
slug: teaching-kids-day-262-set-matrix-zeros
title: "Set Matrix Zeros"
description: "Changing a matrix too soon can create zeros that were never part of the input."
date: 2021-08-19
tags: [Teaching Kids Programming, Matrices]
lesson:
  day: 262
  titleZh: "矩阵置零算法"
  seconds: 892
  youtube: "m2hVJkG7jYg"
  bilibili: https://www.bilibili.com/video/BV19o4y1U7sV/
  helloacm: https://helloacm.com/teaching-kids-programming-set-matrix-zeroes/
  leetcode: https://leetcode.com/problems/set-matrix-zeroes/
---

Changing a matrix too soon can create zeros that were never part of the input.

In `[[1, 0], [3, 4]]`, the original zero requires clearing row 0 and column 1. The 3 must survive. Acting on the newly written zero at the top left would erase it.

Collect the affected rows and columns first. Can the first row and column hold those markers instead?

One detail makes the constant-space version tricky. The top-left cell belongs to both the first row and the first column, so it cannot independently remember whether each needs clearing. Save that information before using either as scratch space.
