---
slug: teaching-kids-day-103-dynamic-programming-algorithm-to-count-bits-for-n-integers
title: "Dynamic Programming Algorithm to Count Bits for N Integers"
description: "The bit count for a number can reuse the result for a smaller one."
date: 2021-03-02
tags: [Teaching Kids Programming, Dynamic programming]
lesson:
  day: 103
  titleZh: "动态规划算法求比特位计数"
  seconds: 1608
  youtube: "ezqDuZ1O6yo"
  bilibili: https://www.bilibili.com/video/BV1454y1h7pG/
  helloacm: https://helloacm.com/teaching-kids-programming-dynamic-programming-algorithm-to-count-bits-for-n-integers/
  practice: https://leetcode.com/problems/counting-bits/
---

The bit count for a number can reuse the result for a smaller one.

Dropping the last binary digit of 13 gives 6. The discarded bit is 1, so the answer for 13 is the answer for 6 plus one.

Start with `count[0] = 0` and fill the table upwards using `count[i // 2] + i % 2`. Even numbers inherit their parent's count unchanged.
