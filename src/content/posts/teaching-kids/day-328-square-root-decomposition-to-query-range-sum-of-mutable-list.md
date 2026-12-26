---
slug: teaching-kids-day-328-square-root-decomposition-to-query-range-sum-of-mutable-list
title: "Square Root Decomposition to Query Range Sum of Mutable List"
description: "A block sum is a compromise between scanning an array and rebuilding all its prefixes."
date: 2021-11-10
updated: 2026-12-26
tags: [Teaching Kids Programming, Prefix sums, Square root decomposition, Range sum queries, Point updates]
lesson:
  day: 328
  titleZh: "可变列表范围求和的平方根分解算法"
  seconds: 2020
  youtube: "hY8miQixfpI"
  bilibili: https://www.bilibili.com/video/BV1bT4y197Eo/
  xigua: https://www.ixigua.com/7029050141600547342
  helloacm: https://helloacm.com/teaching-kids-programming-square-root-decomposition-to-query-range-sum-of-mutable-list/
  leetcode: https://leetcode.com/problems/range-sum-query-mutable/
  related: [703, 38]
---

A block sum is a compromise between scanning an array and rebuilding all its prefixes.

Divide `[1, 2, 3, 4, 5, 6, 7, 8, 9]` into blocks of three. To sum indices 1 through 7 use `2 + 3`, the middle block's 15, then `7 + 8`.

A point update changes only its own block sum. Blocks near the [square root of the array length](/posts/teaching-kids-day-49-binary-search-algorithm-to-compute-the-square-root) balance boundary work against whole-block additions.

Change the centre entry 5 to 15. Only the second block total changes, from 15 to 25. The earlier query should grow by ten while a query wholly inside the first block stays unchanged.

Let a block hold `b` entries. A query touches at most two partial blocks and about `n / b` complete ones. Choosing `b` near the square root of `n` keeps those two kinds of work comparable.
