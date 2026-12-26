---
slug: teaching-kids-day-339-compute-the-number-of-sublists-by-combination-in-math
title: "Compute the Number of Sublists by Combination in Math"
description: "How many nonempty contiguous slices can a list of length four have?"
date: 2021-11-24
updated: 2026-12-26
tags: [Teaching Kids Programming, Combinatorics, Subarrays, Combinations, Triangular numbers]
lesson:
  day: 339
  titleZh: "通过组合数学计算子序列(子列表)总数"
  seconds: 892
  youtube: "82IBw0xaZ1o"
  bilibili: https://www.bilibili.com/video/BV1RQ4y1v7NG/
  xigua: https://www.ixigua.com/7034249873100636708
  helloacm: https://helloacm.com/teaching-kids-programming-compute-the-number-of-sublists-by-combination-in-math/
  practice: https://leetcode.com/problems/number-of-zero-filled-subarrays/
  related: [514, 342]
---

How many nonempty contiguous slices can a list of length four have?

A slice is determined by two distinct boundaries chosen from the five spaces around and between the items. [Choosing two](/posts/teaching-kids-day-519-three-algorithms-to-compute-the-combination-number-recursion-dynamic-programming-math) gives ten slices. Counting by length gives the same `4 + 3 + 2 + 1`.

For nine digits the count is 45. Repeated values do not change the number of positions available.

Counting by starting position gives the same result. The first item can start nine slices, the second eight and the last just one. The sum is [`9 × 10 / 2`](/posts/teaching-kids-day-17-math-induction-tool-sum-of-integers-and-sum-of-squares), exactly the boundary count.

For the zero-filled exercise, split at each nonzero entry. A run of three zeroes gives six slices and a separate run of two gives three. No valid slice can bridge the gap, so the counts add to nine.
