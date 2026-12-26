---
slug: teaching-kids-day-693-find-the-maximum-achievable-number-math-greedy-algorithm
title: "Find the Maximum Achievable Number (Math/Greedy Algorithm)"
description: "How quickly can two numbers meet if both may move one step at a time?"
date: 2024-06-30
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Greedy algorithms, Maximum distance, Operation bounds]
lesson:
  day: 693
  titleZh: "找到最大可实现的数字(贪心算法/数学)"
  seconds: 376
  youtube: "_u9TBN9LAus"
  bilibili: https://www.bilibili.com/video/BV1jipHeMEW2/
  xigua: https://www.ixigua.com/7412754531513008666
  weibo: https://weibo.com/1858482220/OwhdoqyBS
  helloacm: https://helloacm.com/teaching-kids-programming-find-the-maximum-achievable-number/
  leetcode: https://leetcode.com/problems/find-the-maximum-achievable-number/
  related: [627, 386]
---

How quickly can two numbers meet if both may move one step at a time?

Start at 4 and allow three operations. A candidate of 10 can move down to 7 while 4 moves up to 7. Their initial distance of six closes in exactly three moves.

Each operation closes at most two units of distance. The largest reachable candidate is therefore the starting number plus twice the operation budget.

If we start one unit farther away than the proposed maximum, the gap is `2t + 1`. Even spending every operation moving towards each other leaves one unit. That proves why the constructed maximum cannot be improved.

The same argument works in the other direction. Starting at 4 with three moves, the smallest integer that can meet it is `4 - 6 = -2` if negative values are allowed. The two numbers meet at 1.
