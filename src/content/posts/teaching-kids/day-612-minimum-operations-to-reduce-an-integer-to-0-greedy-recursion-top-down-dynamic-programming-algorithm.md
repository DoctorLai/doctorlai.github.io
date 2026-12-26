---
slug: teaching-kids-day-612-minimum-operations-to-reduce-an-integer-to-0-greedy-recursion-top-down-dynamic-programming-algorithm
title: "Minimum Operations to Reduce an Integer to 0 (Greedy Recursion/Top Down Dynamic Programming Algorithm)"
description: "Adding a power of two can be faster than subtracting all the set bits."
date: 2023-07-14
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Powers of two, Recursion, Memoization]
lesson:
  day: 612
  titleZh: "将整数减至0的最少操作(贪心递归/自顶向下动态规划算法)"
  seconds: 1664
  youtube: "tE7iW5u9Cos"
  bilibili: https://www.bilibili.com/video/BV1Gj411d7fN/
  xigua: https://www.ixigua.com/7258646122715939340
  helloacm: https://helloacm.com/teaching-kids-programming-minimum-operations-to-reduce-an-integer-to-0-greedy-recursion-top-down-dynamic-programming-algorithm/
  leetcode: https://leetcode.com/problems/minimum-operations-to-reduce-an-integer-to-0/
  related: [613, 614, 616]
---

Adding a power of two can be faster than subtracting all the set bits.

For 15, subtracting 8, 4, 2 and 1 takes four moves. Adding 1 makes 16, which disappears in one more move. The total is two.

A recursive search can compare rounding toward the neighbouring powers of two and cache the cost of each smaller difference. A [power of two](/posts/teaching-kids-day-75-algorithms-of-power-of-two) itself costs one move.

A useful lower bound is that a positive number which is not a power of two cannot disappear in one move. For 15 we have both that lower bound and a two-move route, so we know the route is optimal.

For 31, adding 1 reaches 32. For 33, subtracting 1 reaches the same 32. The [cached cost](/posts/teaching-kids-day-680-the-cache-function-decorator-in-python) of finishing from there is one move in either case.
