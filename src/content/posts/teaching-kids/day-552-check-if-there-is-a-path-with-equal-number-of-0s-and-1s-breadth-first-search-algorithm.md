---
slug: teaching-kids-day-552-check-if-there-is-a-path-with-equal-number-of-0s-and-1s-breadth-first-search-algorithm
title: "Check if There is a Path With Equal Number of 0's And 1's (Breadth First Search Algorithm)"
description: "Why is a visited flag per grid cell insufficient for a balanced path?"
date: 2023-01-04
tags: [Teaching Kids Programming, Graphs]
lesson:
  day: 552
  titleZh: "检查是否存在一条0和1数目相等的路径(广度优先搜索算法)"
  seconds: 924
  youtube: "jxXpfa4fO2M"
  bilibili: https://www.bilibili.com/video/BV1g8411J7UT/
  xigua: https://www.ixigua.com/7184807794925797946
  helloacm: https://helloacm.com/teaching-kids-programming-check-if-there-is-a-path-with-equal-number-of-0s-and-1s-breadth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/check-if-there-is-a-path-with-equal-number-of-0s-and-1s/
---

Why is a visited flag per grid cell insufficient for a balanced path?

Two routes into the same square can have different numbers of ones. A suffix that balances one prefix might not balance the other. Queue the position together with the balance between ones and zeroes.

Merge only states with all three fields equal. A balance larger in magnitude than the number of remaining moves can never return to zero.

At a square with balance 2 and two moves left, both future cells must be zeroes. A single one would make it impossible to recover. Try labelling a small grid with the set of balances that can reach each square.
