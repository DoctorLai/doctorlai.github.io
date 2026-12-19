---
slug: teaching-kids-day-184-dynamic-programming-to-compute-minimum-number-of-coins
title: "Dynamic Programming to Compute Minimum Number of Coins"
description: "A small table can rescue a coin choice that looks good but costs too much."
date: 2021-05-22
tags: [Teaching Kids Programming, Dynamic programming]
lesson:
  day: 184
  titleZh: "最少零钱硬币数之动态规划算法"
  seconds: 1544
  youtube: "nJ4Ij1lfydw"
  bilibili: https://www.bilibili.com/video/BV1q44y1r7gv/
  helloacm: https://helloacm.com/teaching-kids-programming-dynamic-programming-algorithm-to-compute-minimum-number-of-coins/
  practice: https://leetcode.com/problems/coin-change/
---

A small table can rescue a coin choice that looks good but costs too much.

With coins 1, 3 and 4, six can be made as `4 + 1 + 1` or `3 + 3`. To fill the entry for six, add one coin to the best entries for five, three and two.

Mark unreachable amounts separately. With only even coins, no number of additions can make five.
