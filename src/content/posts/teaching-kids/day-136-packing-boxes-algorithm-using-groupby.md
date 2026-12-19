---
slug: teaching-kids-day-136-packing-boxes-algorithm-using-groupby
title: "Packing Boxes Algorithm using GroupBy"
description: "Packing equal neighbours into boxes is different from grouping every copy of a value."
date: 2021-04-04
tags: [Teaching Kids Programming, Python]
lesson:
  day: 136
  titleZh: "GroupBy算法"
  seconds: 891
  youtube: "nzjKqIYaLYs"
  bilibili: https://www.bilibili.com/video/BV1JK411w7r8/
  helloacm: https://helloacm.com/teaching-kids-programming-packing-boxes-algorithm-using-groupby/
  practice: https://leetcode.com/problems/consecutive-characters/
---

Packing equal neighbours into boxes is different from grouping every copy of a value.

For `[2, 2, 5, 2]`, the desired boxes are `[2, 2]`, `[5]` and `[2]`. Sorting first would join the two runs of 2 and lose their positions.

Python's `groupby` supplies an iterator per run. Materialise each box before advancing the shared input iterator.
