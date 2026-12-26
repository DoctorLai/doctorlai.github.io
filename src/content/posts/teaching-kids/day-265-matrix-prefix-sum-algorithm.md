---
slug: teaching-kids-day-265-matrix-prefix-sum-algorithm
title: "Matrix Prefix Sum Algorithm"
description: "A rectangular sum can be recovered from four corner values."
date: 2021-08-22
updated: 2026-12-26
tags: [Teaching Kids Programming, Prefix sums, Matrices, Range sum queries, Inclusion-exclusion]
lesson:
  day: 265
  titleZh: "矩阵前缀和算法"
  seconds: 1054
  youtube: "lS3LtoYA3FA"
  bilibili: https://www.bilibili.com/video/BV1Bb4y1S7dT/
  helloacm: https://helloacm.com/teaching-kids-programming-matrix-prefix-sum-algorithm/
  practice: https://leetcode.com/problems/range-sum-query-2d-immutable/
  related: [38, 283, 703]
---

A rectangular sum can be recovered from four corner values.

Store at each boundary the sum of the rectangle above and to its left. For a query take the large prefix, subtract the strip above and the strip on the left, then [add their overlap back once](/posts/teaching-kids-day-588-sum-the-multiples-in-a-range-using-venn-diagram-math-and-bruteforce-algorithm).

In `[[1, 2], [3, 4]]`, the bottom-right cell alone gives `10 - 3 - 4 + 1 = 4`.

Add a row and a column of zeroes around the prefix table. A query starting at the top or left edge then subtracts a real zero rather than accidentally using Python's negative indices.

Think of cutting away the rows above the rectangle and the columns to its left. The top-left corner was in both discarded pieces. Adding it back once corrects the double subtraction.
