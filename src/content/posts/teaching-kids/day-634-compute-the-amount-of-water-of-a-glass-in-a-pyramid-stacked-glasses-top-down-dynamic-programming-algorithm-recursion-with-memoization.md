---
slug: teaching-kids-day-634-compute-the-amount-of-water-of-a-glass-in-a-pyramid-stacked-glasses-top-down-dynamic-programming-algorithm-recursion-with-memoization
title: "Compute the Amount of Water of a Glass in a Pyramid Stacked Glasses (Top Down Dynamic Programming Algorithm - Recursion with Memoization)"
description: "A glass in a pyramid can receive overflow from two parents."
date: 2023-10-02
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Champagne tower, Recursion, Memoization]
lesson:
  day: 634
  titleZh: "计算金字塔叠放玻璃杯中的水量(自顶向下动态规划算法 - 带记忆的递归)"
  seconds: 1362
  youtube: "7B_PR6II1ew"
  bilibili: https://www.bilibili.com/video/BV1Tm4y1g7tC/
  xigua: https://www.ixigua.com/7287568119353049640
  helloacm: https://helloacm.com/teaching-kids-programming-compute-the-amount-of-water-of-a-glass-in-a-pyramid-stacked-glasses-top-down-dynamic-programming-algorithm-recursion-with-memoization/
  leetcode: https://leetcode.com/problems/champagne-tower/
  related: [52, 116]
---

A glass in a pyramid can receive overflow from two parents.

Pour four units into a top glass of capacity one. It passes 1.5 to each child. Each child keeps one and sends 0.25 along each outgoing edge, so the centre glass two rows down receives 0.5.

[Cache the amounts](/posts/teaching-kids-day-680-the-cache-function-decorator-in-python) arriving at each glass. Clamp only the reported fill level; the excess is needed to compute the next row.

The glasses at the extreme left and right each have only one parent. Treat a parent outside the row as contributing zero. This also makes the symmetry of the two edge glasses a useful test.

One unit fills the top glass without spilling. A second unit splits into two halves in the row below. At exactly three units those two glasses are full, but nothing has reached the third row yet.
