---
slug: teaching-kids-day-614-minimum-operations-to-reduce-an-integer-to-0-recursion-with-math-proof
title: "Minimum Operations to Reduce an Integer to 0 (Recursion with Math Proof)"
description: "Why can we ignore a trailing binary zero in this operation-count problem?"
date: 2023-07-21
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Powers of two, Recursion, Mathematical proof]
lesson:
  day: 614
  titleZh: "将整数减至0的最少操作(数学证明+另一种递归)"
  seconds: 1322
  youtube: "qUADNIymH9k"
  bilibili: https://www.bilibili.com/video/BV1z14y1z7Yy/
  xigua: https://www.ixigua.com/7259896991549751860
  helloacm: https://helloacm.com/teaching-kids-programming-minimum-operations-to-reduce-an-integer-to-0-math-analysis-another-recursion/
  leetcode: https://leetcode.com/problems/minimum-operations-to-reduce-an-integer-to-0/
  related: [612, 613, 616]
---

Why can we ignore a trailing binary zero in this operation-count problem?

For an even target, take an optimal signed sum of [powers of two](/posts/teaching-kids-day-75-algorithms-of-power-of-two). Any unit terms can be paired: opposite signs cancel and equal signs combine into a two. Now halve every term.

Doubling a solution also preserves its length, so an even number and its half cost the same. For odd inputs compare removing or adding a unit before halving.

The reduction for an even number gives a free simplification in the calculation. Halving is not one of the puzzle moves; it rescales every power used in a possible solution. Adding a move to the count for this step would overestimate the answer.

Compare 5 and 40. The two moves `5 - 4 - 1` scale to `40 - 32 - 8`. Neither number is a single power of two, so both solutions attain the minimum.
