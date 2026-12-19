---
slug: teaching-kids-day-3-computing-fibonacci-numbers-using-3-methods
title: "Computing Fibonacci Numbers using 3 Methods"
description: "The Fibonacci recurrence is short, but how much work does it do?"
date: 2020-11-23
tags: [Teaching Kids Programming, Dynamic programming]
lesson:
  day: 3
  titleZh: "求斐波那契数列的三种算法"
  seconds: 694
  youtube: "VJ57zFL5QmQ"
  bilibili: https://www.bilibili.com/video/BV1zz4y1k7CJ/
  helloacm: https://helloacm.com/teaching-kids-programming-computing-fibonacci-numbers-using-3-methods/
  leetcode: https://leetcode.com/problems/fibonacci-number/
---

The Fibonacci recurrence is short, but how much work does it do?

Draw the calls for `F(5)`. Both `F(4)` and `F(3)` ask for `F(2)`. Plain recursion repeats that work; a cache answers the second request immediately.

For a third version start with `a, b = 0, 1` and repeat `a, b = b, a + b`. After five steps `a` is 5. Where did all the earlier results go?
