---
slug: teaching-kids-day-17-math-induction-tool-sum-of-integers-and-sum-of-squares
title: "Math Induction Tool (Sum of Integers & Sum of Squares)"
description: "A formula for a sum needs both a starting point and a way to grow."
date: 2020-12-07
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Mathematical induction, Arithmetic series, Sum of squares]
lesson:
  day: 17
  titleZh: "数学归纳法简介(数列求和，数列平方和)"
  seconds: 1074
  youtube: "mUTSBECjd8w"
  bilibili: https://www.bilibili.com/video/BV1Py4y1B7bj/
  helloacm: https://helloacm.com/teaching-kids-programming-introduction-to-math-induction/
  practice: https://leetcode.com/problems/find-the-pivot-integer/
  related: [32, 544, 33]
---

A formula for a sum needs both a starting point and a way to grow.

Assume the first `n` positive integers add to `n(n+1)/2`. Adding the next integer gives `(n+1)(n+2)/2`, just the proposed formula with the index advanced by one.

Check the base case at 1. Then try the same two steps for the square sum `n(n+1)(2n+1)/6`, adding a square rather than a single integer.

For the square sum, factor out `n + 1` after adding `(n + 1)²`. The part that remains above the denominator 6 is `2n² + 7n + 6`, which factors into `(n + 2)(2n + 3)`.

Think of a [staircase with rows](/posts/teaching-kids-day-302-progressive-stairs-via-simulation-binary-search-or-math) of one through five tiles. A second copy, turned upside down, completes a rectangle five tiles high and six wide. Half of 30 checks the sum at 5.
