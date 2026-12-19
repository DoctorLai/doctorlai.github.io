---
slug: teaching-kids-day-636-compute-sum-of-1-1-plus-2-plus-n-using-math-and-python
title: "Compute Sum of 1/(1+2+..N) Using Math and Python"
description: "The reciprocals of triangular numbers hide a telescoping sum."
date: 2023-10-08
tags: [Teaching Kids Programming, Maths]
lesson:
  day: 636
  titleZh: "数学求和Sum(1/(1+2+..N))"
  seconds: 709
  youtube: "3IWq_3L2RT4"
  bilibili: https://www.bilibili.com/video/BV1Qw411z7kX/
  xigua: https://www.ixigua.com/7290177016975295011
  helloacm: https://helloacm.com/teaching-kids-programming-compute-sum-of-1-12-n-using-math-and-python/
  practice: https://leetcode.com/problems/fraction-addition-and-subtraction/
---

The reciprocals of triangular numbers hide a telescoping sum.

The kth triangular number is `k(k+1)/2`. Its reciprocal can be written as `2/k - 2/(k+1)`. Adding neighbouring terms cancels the interior fractions.

The first `n` terms therefore total `2 - 2/(n+1)`. Check `n = 3` using `1 + 1/3 + 1/6`, then predict the limiting value.
