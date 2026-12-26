---
slug: teaching-kids-day-482-backtracking-algorithm-to-find-factor-combinations-math-recursive-depth-first-search
title: "Backtracking Algorithm to Find Factor Combinations (Math, Recursive Depth First Search)"
description: "How can we list the factor combinations of 12 without counting rearrangements?"
date: 2022-06-06
updated: 2026-12-26
tags: [Teaching Kids Programming, Backtracking, Factor combinations, Depth-first search, Divisibility]
lesson:
  day: 482
  titleZh: "寻找因子组合的回溯算法(数学,递归深度优先搜索)"
  seconds: 883
  youtube: "eze2JlcIF5w"
  bilibili: https://www.bilibili.com/video/BV1vY4y137Zz/
  xigua: https://www.ixigua.com/7106305620319404551
  helloacm: https://helloacm.com/teaching-kids-programming-backtracking-algorithm-to-find-factor-combinations-math-recursive-depth-first-search/
  leetcode: https://leetcode.com/problems/factor-combinations/
  related: [483, 466]
---

How can we list the factor combinations of 12 without counting rearrangements?

Choose 2 first and leave 6. We can stop with `[2, 6]` or split 6 into `[2, 3]` to get `[2, 2, 3]`. Starting instead with 3 gives `[3, 4]`.

Require each new factor to be at least the previous one. The factor 1 must stay out or the recursion would never shrink.

A [prime](/posts/teaching-kids-day-146-generate-prime-numbers-using-sieve-of-eratosthenes-algorithms) such as 13 has no answer if a combination must contain at least two factors. For a square like 16, include the pair `(4, 4)`: the factors need not be distinct.

We only need to try the smaller member of each [factor pair](/posts/teaching-kids-day-96-perfect-number-validation-algorithm) up to the square root. If both factors were larger than that, their product would already exceed the number we are splitting.
