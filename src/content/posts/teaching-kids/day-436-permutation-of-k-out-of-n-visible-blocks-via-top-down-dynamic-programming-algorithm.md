---
slug: teaching-kids-day-436-permutation-of-k-out-of-n-visible-blocks-via-top-down-dynamic-programming-algorithm
title: "Permutation of K out of N Visible Blocks via Top Down Dynamic Programming Algorithm"
description: "Where can the shortest block go in a row of different heights?"
date: 2022-04-01
updated: 2026-12-26
tags: [Teaching Kids Programming, Combinatorics, Permutations, Visible blocks, Dynamic programming]
lesson:
  day: 436
  titleZh: "通过自顶向下动态规划算法对N个可见块中的K个进行置换"
  seconds: 1027
  youtube: "rUKd2x1uf9s"
  bilibili: https://www.bilibili.com/video/BV1bu411i7hp/
  xigua: https://www.ixigua.com/7081761205114634789
  helloacm: https://helloacm.com/teaching-kids-programming-permutation-of-k-out-of-n-visible-blocks-via-top-down-dynamic-programming-algorithm/
  practice: https://leetcode.com/problems/number-of-ways-to-rearrange-sticks-with-k-sticks-visible/
  related: [147, 104]
---

Where can the shortest block go in a row of different heights?

At the front it is visible and increases the count by one. In any of the other `n - 1` positions a taller block stands before it, so the visible count stays the same.

This gives `F(n,k) = F(n-1,k-1) + (n-1)F(n-1,k)`. Draw the [six arrangements of three blocks](/posts/teaching-kids-day-111-recursive-permutation-algorithm) and find the three with exactly two visible.

The arrangements with two visible blocks are `132`, `213` and `231`. To check them, read the heights from left to right and count [each new record](/posts/teaching-kids-day-155-implement-the-accumulate-function-in-python). The first block is always visible.

There is exactly one way to see all the blocks: line them up from shortest to tallest. To see just one, put the tallest first. The other `n - 1` blocks can then appear in any order.
