---
slug: teaching-kids-day-150-sudoku-validator-algorithm-using-27-hash-sets
title: "Sudoku Validator/Algorithm using 27 Hash Sets"
description: "A Sudoku placement must satisfy three independent uniqueness tests."
date: 2021-04-18
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Sudoku, Hash sets, Constraint validation]
lesson:
  day: 150
  titleZh: "用27个哈希集合来验证数独是否有效"
  seconds: 899
  youtube: "gjY7CBqNtAs"
  bilibili: https://www.bilibili.com/video/BV1Dp4y1t7aj/
  helloacm: https://helloacm.com/teaching-kids-programming-sudoku-validator/
  practice: https://leetcode.com/problems/valid-sudoku/
  related: [557, 380]
---

A Sudoku placement must satisfy three independent uniqueness tests.

For a digit at zero-based row 5 and column 7, inspect the [sets](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) for row 5, column 7 and box `3 × (5 // 3) + 7 // 3 = 5`. A duplicate in any one of them is enough to reject it.

Nine rows, nine columns and nine boxes give 27 sets. Skip empty cells rather than treating blanks as repeated digits.

Occupied cells in the same box can be several rows apart. With zero-based coordinates, `(3, 6)` and `(5, 8)` both map to box 5. Put the same digit in those positions to test the box check independently of the row and column checks.

A valid partial board can still leave a square with no legal digit. The validator only checks entries already on the board. Finding a completion requires [trying choices for the empty squares](/posts/teaching-kids-day-31-backtracking-algorithm-to-solve-n-queen-problem) as well.
