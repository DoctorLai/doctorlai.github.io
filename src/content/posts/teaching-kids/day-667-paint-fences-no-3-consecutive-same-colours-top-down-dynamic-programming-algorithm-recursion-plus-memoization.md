---
slug: teaching-kids-day-667-paint-fences-no-3-consecutive-same-colours-top-down-dynamic-programming-algorithm-recursion-plus-memoization
title: "Paint Fences (No 3 Consecutive Same Colours) - Top Down Dynamic Programming Algorithm (Recursion + Memoization)"
description: "Counting fence colourings requires knowing whether the last colour was already repeated."
date: 2024-02-22
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Fence painting, Recursion, Memoization]
lesson:
  day: 667
  titleZh: "给栅栏涂油漆(不能3个连续相同颜色)自顶向下动态规划算法(递归+记忆化搜索)"
  seconds: 695
  youtube: "m5Wn6M5s50A"
  bilibili: https://www.bilibili.com/video/BV1Mu4m1371H/
  xigua: https://www.ixigua.com/7343232828102541839
  helloacm: https://helloacm.com/teaching-kids-programming-paint-fences-no-3-consecutive-same-colours-top-down-dynamic-programming-algorithm-recursion-memoization/
  leetcode: https://leetcode.com/problems/paint-fence/
  related: [668, 430]
---

Counting fence colourings requires knowing whether the last colour was already repeated.

With two colours and three posts there are eight unrestricted paintings. Only the two monochrome ones are forbidden, leaving six. A recursive call needs the number of posts left and whether the current run has length one or two.

Changing colour offers `k - 1` choices. Keeping the same colour is allowed only after a run of one.

For a single colour the first two posts have one possible painting, but three posts have none. This is a particularly good test of the branch that tries to change colour: it has zero alternatives.

Once the current colour has been used twice in a row, the next post has `k - 1` choices. Whichever new colour we choose, the [run length](/posts/teaching-kids-day-318-run-length-encoding-compression-algorithm) resets to one. The names of the colours need not appear in [the cache](/posts/teaching-kids-day-680-the-cache-function-decorator-in-python).
