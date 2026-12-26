---
slug: teaching-kids-day-638-number-of-ways-to-stay-in-the-same-place-after-some-steps-top-down-dynamic-programming-algorithm-recursion-with-memoization
title: "Number of Ways to Stay in the Same Place After Some Steps (Top Down Dynamic Programming Algorithm, Recursion with Memoization)"
description: "A walker can return to the starting square without reversing every move immediately."
date: 2023-10-15
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Path counting, Recursion, Memoization]
lesson:
  day: 638
  titleZh: "经过一些步骤后保持在同一位置的方法数(自顶向下动态规划算法/记忆化递归搜索)"
  seconds: 968
  youtube: "jVoYCu5mpV4"
  bilibili: https://www.bilibili.com/video/BV1F84y1R7QT/
  xigua: https://www.ixigua.com/7293629948252652042
  helloacm: https://helloacm.com/teaching-kids-programming-number-of-ways-to-stay-in-the-same-place-after-some-steps-top-down-dynamic-programming-algorithm-recursion-with-memoization/
  leetcode: https://leetcode.com/problems/number-of-ways-to-stay-in-the-same-place-after-some-steps/
  related: [520, 661, 627]
---

A walker can return to the starting square without reversing every move immediately.

With two steps and at least two squares, staying twice and going right then left are the two valid returns. A first step left is outside the array.

[Cache by position](/posts/teaching-kids-day-680-the-cache-function-decorator-in-python) and steps remaining. If the position exceeds the remaining steps, even walking left on every move cannot get home in time.

On an array of length one, only staying still is legal. There is exactly one way to return for every move count, even zero. This case catches a recurrence that accidentally allows a step beyond the right edge.

A walker three positions away with only two moves left cannot return. Dropping such states early also bounds how much of a very long array the calculation needs to visit.
