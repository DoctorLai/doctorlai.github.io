---
slug: teaching-kids-day-359-find-partition-equal-subset-sum-top-down-dynamic-programming-algorithm
title: "Find Partition Equal Subset Sum (Top Down Dynamic Programming Algorithm)"
description: "An equal partition asks whether some subset reaches half the total."
date: 2021-12-13
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Subset sum, Equal partition, Memoization]
lesson:
  day: 359
  titleZh: "数组分成和相等的两个子序列 (自顶向下动态规划算法)"
  seconds: 861
  youtube: "2ikhS9NNbmc"
  bilibili: https://www.bilibili.com/video/BV1Sr4y1D7Kp/
  xigua: https://www.ixigua.com/7041277947424014885
  helloacm: https://helloacm.com/teaching-kids-programming-find-partition-equal-subset-sum-top-down-dynamic-programming-algorithm/
  leetcode: https://leetcode.com/problems/partition-equal-subset-sum/
  related: [360, 373, 141]
---

An equal partition asks whether some subset reaches half the total.

For `[1, 5, 11, 5]` the target is 11. Either the single 11 or the other three items make it. At each index, recurse with the item skipped or with its value subtracted from the target.

[Cache the index and remaining sum](/posts/teaching-kids-day-680-the-cache-function-decorator-in-python) together. The same remaining sum with fewer choices is a different question.

Before trying any branch, check whether the total is odd. No two equal integer sums can add to an odd number. This saves a complete search on examples such as `[1, 2, 4]`.

An even total is necessary but not enough. In `[2, 2, 2, 4]` the target is 5, yet [every subset](/posts/teaching-kids-day-433-finding-all-subsets-via-backtracking-algorithm-recursion-depth-first-search) has an even sum. There is no way to fill the missing odd unit.
