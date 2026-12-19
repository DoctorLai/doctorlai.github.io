---
slug: teaching-kids-day-652-the-birthday-candles-problem-three-algorithms
title: "The Birthday Candles Problem (Three Algorithms)"
description: "Which birthday brings the total number of candles to 231?"
date: 2023-12-01
tags: [Teaching Kids Programming, Binary search]
lesson:
  day: 652
  titleZh: "生日蜡烛问题(三种算法)"
  seconds: 1059
  youtube: "8cuOUwiV05M"
  bilibili: https://www.bilibili.com/video/BV1HC4y1q7ak/
  xigua: https://www.ixigua.com/7317254130777784884
  helloacm: https://helloacm.com/teaching-kids-programming-the-birthday-candles-problem-three-algorithms/
  practice: https://leetcode.com/problems/arranging-coins/
---

Which birthday brings the total number of candles to 231?

If the nth birthday uses n candles, the running total is `n(n+1)/2`. Since `21 × 22 / 2 = 231`, the answer is the twenty-first birthday.

Try accumulating one birthday at a time, binary searching the increasing totals and solving the quadratic. A target of 232 tests whether each method checks exact equality.
