---
slug: teaching-kids-day-521-largest-sum-of-non-adjacent-numbers-disappearing-coins-2d-version-dynamic-programming-algorithm
title: "Largest Sum of Non-Adjacent Numbers, Disappearing Coins 2D Version (Dynamic Programming Algorithm)"
description: "What if picking one coin makes both neighbouring rows disappear?"
date: 2022-09-18
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Non-adjacent sums, Matrices, State reduction]
lesson:
  day: 521
  titleZh: "非相邻数字的最大总和(2D版本-矩阵中消失的硬币-动态规划算法)"
  seconds: 997
  youtube: "bisgXviPB-M"
  bilibili: https://www.bilibili.com/video/BV1XT411T7k8/
  xigua: https://www.ixigua.com/7145971759903146529
  helloacm: https://helloacm.com/teaching-kids-programming-largest-sum-of-non-adjacent-numbers-2d-version-disappearing-coins-in-a-matrix/
  leetcode: https://leetcode.com/problems/house-robber/
  related: [101, 219]
---

What if picking one coin makes both neighbouring rows disappear?

First solve the non-adjacent selection problem inside each row. For `[4, 1, 5]` the best row total is 9. Now each row has a single score, and choosing it rules out the rows immediately above and below.

Apply the same [take-or-skip recurrence](/posts/teaching-kids-day-213-sum-of-distinct-positive-factorial-numbers-via-dfs-algorithm) to the row scores. For `[9, 12, 7]`, taking the outer rows wins with 16.

Choosing two coins in the same row does not make the next row disappear twice. Once we use a row at all, its neighbours are unavailable. That is why it is safe to keep only the best legal score within each row.

Reduce three rows to scores 7, 10 and 6. Taking the middle row blocks the other two, while taking the outer rows earns 13. A second one-dimensional calculation is enough once the row scores are known.
