---
slug: teaching-kids-day-595-compute-the-probability-matrix-math-of-walking-in-a-grid-unique-paths
title: "Compute the Probability Matrix (Math) of Walking in a Grid (Unique Paths)"
description: "Counting routes and measuring the probability of visiting a square are different questions."
date: 2023-05-21
updated: 2026-12-26
tags: [Teaching Kids Programming, Probability, Grid paths, Random walks, Probability distributions]
lesson:
  day: 595
  titleZh: "计算在网格中行走的(数学)概率矩阵(唯一路径)"
  seconds: 626
  youtube: "oIuHw-h8gDU"
  bilibili: https://www.bilibili.com/video/BV1Eh411c7d1/
  xigua: https://www.ixigua.com/7237141229954630182
  helloacm: https://helloacm.com/teaching-kids-programming-probability-matrix-of-walking-in-a-grid-unique-paths/
  leetcode: https://leetcode.com/problems/unique-paths/
  related: [99, 365]
---

Counting routes and measuring the probability of visiting a square are different questions.

In a three-by-three grid, move right or down with equal probability when both are available. The centre can be reached by right-down or down-right, each with probability one quarter.

At an edge only one move remains, so pass on all the arriving probability. The bottom-right square must receive total probability one.

Six different routes reach the far corner of this grid, but they are not equally likely. Going right twice forces both remaining moves, so that route has probability one quarter. Alternating right and down leaves three free decisions and has probability one eighth.

Draw a diagonal across all cells reached after exactly two moves. The probabilities there are [one quarter, one half and one quarter](/posts/teaching-kids-day-366-multiple-strange-coin-flips-toss-bottom-up-dynamic-programming-algorithm-knapsack-variant). They add to one because every walk visits exactly one cell on that diagonal.
