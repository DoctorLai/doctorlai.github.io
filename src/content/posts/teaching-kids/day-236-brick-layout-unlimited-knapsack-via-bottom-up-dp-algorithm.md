---
slug: teaching-kids-day-236-brick-layout-unlimited-knapsack-via-bottom-up-dp-algorithm
title: "Brick Layout (Unlimited Knapsack) via Bottom Up DP Algorithm"
description: "We can count brick layouts by building up from the empty row."
date: 2021-07-13
tags: [Teaching Kids Programming, Dynamic programming]
lesson:
  day: 236
  titleZh: "至底向上的动态规划算法求砌砖头数(无限背包变种)"
  seconds: 721
  youtube: "g1SUTLY2tj0"
  bilibili: https://www.bilibili.com/video/BV1KX4y1A7ER/
  helloacm: https://helloacm.com/teaching-kids-programming-brick-layout-unlimited-knapsack-via-bottom-up-dynamic-programming-algorithm/
  practice: https://leetcode.com/problems/combination-sum-iv/
---

We can count brick layouts by building up from the empty row.

For brick widths 1 and 2 start with one way to fill width zero. At each positive width add the counts one and two places back, ignoring negative indices. Widths 1 through 4 have counts 1, 2, 3 and 5.

Explain why each layout is counted once by pointing to its last brick.

Each row width can be assembled in more than one order. With a brick of width 3 added to the original set, width 3 gains a fourth layout and width 4 gains two, one for each ordering of 1 and 3.
