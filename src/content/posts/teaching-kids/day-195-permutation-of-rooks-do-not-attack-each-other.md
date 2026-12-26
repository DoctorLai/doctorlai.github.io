---
slug: teaching-kids-day-195-permutation-of-rooks-do-not-attack-each-other
title: "Permutation of Rooks Do Not Attack Each Other"
description: "How many ways can we put one rook in each row without sharing any column?"
date: 2021-06-02
updated: 2026-12-26
tags: [Teaching Kids Programming, Combinatorics, Permutations, Chess, Factorials]
lesson:
  day: 195
  titleZh: "棋盘上互不攻击的车"
  seconds: 569
  youtube: "6D6N6HuKwgY"
  bilibili: https://www.bilibili.com/video/BV1iq4y1j7Lv/
  helloacm: https://helloacm.com/teaching-kids-programming-permutation-of-rooks-do-not-attack-each-other/
  practice: https://leetcode.com/problems/n-queens/
  related: [93, 31]
---

How many ways can we put one rook in each row without sharing any column?

On a three-by-three board the first row has three choices. The second has two unused columns, and the last has just one. Multiplication gives [six arrangements](/posts/teaching-kids-day-111-recursive-permutation-algorithm).

Write down the chosen columns in row order. Every permutation works for rooks. The related queens puzzle adds a diagonal restriction.

Adding a fourth row and column multiplies the number of arrangements by four. Choose the first rook's column in four ways, then view the unused rows and columns as the original three-by-three board.

A rook arrangement gives a starting point for the queens exercise. Placing rooks along the main diagonal is legal, yet every pair would attack if they were queens. The extra diagonal check removes this arrangement.
