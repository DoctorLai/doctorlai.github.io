---
slug: teaching-kids-day-61-search-in-a-2d-sorted-matrix
title: "Search in a 2D Sorted Matrix"
description: "When can a matrix be searched as if it were a single sorted list?"
date: 2021-01-19
updated: 2026-12-26
tags: [Teaching Kids Programming, Binary search, Matrices, Sorted arrays, Index mapping]
lesson:
  day: 61
  titleZh: "有序矩阵里搜索算法"
  seconds: 941
  youtube: "tQfvaMALYf0"
  bilibili: https://www.bilibili.com/video/BV16K4y1W7Rv/
  helloacm: https://helloacm.com/teaching-kids-programming-search-in-a-2d-sorted-matrix/
  practice: https://leetcode.com/problems/search-a-2d-matrix/
  related: [2, 176, 297]
---

When can a matrix be searched as if it were a single sorted list?

Take two rows `[1, 4, 6]` and `[8, 9, 11]`. The order continues across the row break, so virtual index 4 is at `divmod(4, 3) = (1, 1)` and holds 9.

Use that conversion for each midpoint. What goes wrong if the second row starts at 5 instead?

A row starting at 5 would come immediately after a 6, so the [flattened order](/posts/teaching-kids-day-232-introducing-the-chain-function-in-python) would drop at that boundary. Each row being sorted separately is a weaker promise than binary search needs.

Test the first item of the second row. Its flat index is exactly the row width, so the quotient must be 1 and the remainder 0. This catches a mix-up between row count and column count.
