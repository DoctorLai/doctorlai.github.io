---
slug: teaching-kids-day-185-minimum-number-of-operations-to-target-number
title: "Minimum Number of Operations to Target Number"
description: "It is easier to undo a doubling when we know the final number."
date: 2021-05-23
tags: [Teaching Kids Programming, Greedy algorithms]
lesson:
  day: 185
  titleZh: "最少操作转换到目标数字"
  seconds: 665
  youtube: "J67yIutNs2k"
  bilibili: https://www.bilibili.com/video/BV1dh411v714/
  helloacm: https://helloacm.com/teaching-kids-programming-minimum-number-of-operations-to-target-number/
  practice: https://leetcode.com/problems/broken-calculator/
---

It is easier to undo a doubling when we know the final number.

Suppose we can double or subtract one. To reach 15 from 4, work backwards: 15 must first become 16 because an odd number cannot be the result of doubling. Halve twice to reach 4.

Reverse the route to get `4 → 8 → 16 → 15`. Once the backward value falls below the start, only increments are useful.
