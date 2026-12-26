---
slug: teaching-kids-day-520-number-of-ways-to-reach-a-position-after-exactly-k-steps-combinations-plus-math-plus-dynamic-programming-algorithms
title: "Number of Ways to Reach a Position After Exactly k Steps (Combinations + Math + Dynamic Programming Algorithms)"
description: "Each walk of a fixed length can be described by the positions of its rightward steps."
date: 2022-09-16
updated: 2026-12-26
tags: [Teaching Kids Programming, Combinatorics, Path counting, Combinations, Dynamic programming]
lesson:
  day: 520
  titleZh: "在恰好 k 步后到达位置的方法数(组合 + 数学 + 动态规划算法)"
  seconds: 1377
  youtube: "PeVCNEGTgxs"
  bilibili: https://www.bilibili.com/video/BV1dd4y167uc/
  xigua: https://www.ixigua.com/7144486903625024003
  helloacm: https://helloacm.com/teaching-kids-programming-number-of-ways-to-reach-a-position-after-exactly-k-steps-combinations-math-dynamic-programming-algorithms/
  leetcode: https://leetcode.com/problems/number-of-ways-to-reach-a-position-after-exactly-k-steps/
  related: [638, 99, 661]
---

Each walk of a fixed length can be described by the positions of its rightward steps.

To go from 2 to 4 in four moves, we need three right steps and one left step. The single left step may occur in any of four positions.

Solve [`right + left = steps`](/posts/teaching-kids-day-324-linear-equation-with-two-unknowns-chicken-and-rabbit-problem) and `right - left = displacement` first. A negative or non-integer step count means there is no valid walk.

Try making the same trip in five steps. The required number of right steps would be three and a half, so no sequence works. Adding two steps instead leaves room for a cancelling pair of moves.

Reflecting a walk swaps every left step with a right step. The four-step journeys from 2 to 4 therefore pair up exactly with the four-step journeys from 2 to 0.
