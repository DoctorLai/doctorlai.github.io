---
slug: teaching-kids-day-176-binary-matrix-leftmost-one
title: "Binary Matrix Leftmost One"
description: "A sorted binary row has just one boundary between zeroes and ones."
date: 2021-05-14
updated: 2026-12-26
tags: [Teaching Kids Programming, Matrices, Binary matrices, Sorted rows, Staircase search]
lesson:
  day: 176
  titleZh: "寻找二进制矩阵中最左边的1"
  seconds: 685
  youtube: "_SIRAwVmieM"
  bilibili: https://www.bilibili.com/video/BV14541137Ny/
  helloacm: https://helloacm.com/teaching-kids-programming-binary-matrix-leftmost-one/
  practice: https://leetcode.com/problems/leftmost-column-with-at-least-a-one/
  related: [61, 56]
---

A sorted binary row has just one boundary between zeroes and ones.

Start at the top right of a row-sorted matrix. On a 1, remember the column and move left to try to improve it. On a 0, everything farther left in this row is also zero, so move down.

Each move discards a row or column. What value should we return if no 1 was ever recorded?

For a matrix with five rows and six columns the staircase walk can inspect at most ten cells. Every step before the last consumes one row or column, and the last step leaves the matrix.

If every entry is zero, the walk stays in the last column until it falls off the bottom. Keep a separate record of whether a one was seen, or that last column may be mistaken for an answer.
