---
slug: teaching-kids-day-283-dynamic-programming-to-calculate-largest-square-submatrix
title: "Dynamic Programming to Calculate Largest Square Submatrix"
description: "A large all-one square needs support from three neighbouring squares."
date: 2021-09-12
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Maximal square, Binary matrices, Tabulation]
lesson:
  day: 283
  titleZh: "计算最大子正方矩阵的动态规划算法"
  seconds: 1022
  youtube: "DrQC6_Q3c64"
  bilibili: https://www.bilibili.com/video/BV1vq4y1N7wz/
  helloacm: https://helloacm.com/teaching-kids-programming-dynamic-programming-algorithm-to-calculate-largest-square-submatrix/
  practice: https://leetcode.com/problems/maximal-square/
  related: [265, 116]
---

A large all-one square needs support from three neighbouring squares.

If a cell is one, look above, left and diagonally above-left. Side lengths 3, 2 and 3 allow a square of side `1 + min(3, 2, 3) = 3` ending here.

A zero resets the side length to zero. Remember to square the best side if the question asks for area.

Why check the diagonal as well as the cells above and to the left? In `[[0, 1], [1, 1]]`, both neighbours are ones, but the missing top-left corner prevents a square of side two.

We can recover the winning square as well as its area. If a side of 3 ends at row 5, column 7, its top-left corner is at row 3, column 5. Each span [includes both endpoints](/posts/teaching-kids-day-524-count-days-spent-together-intersection-of-two-intervals-plus-line-sweep-algorithm).
