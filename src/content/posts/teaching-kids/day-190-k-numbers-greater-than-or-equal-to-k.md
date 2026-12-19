---
slug: teaching-kids-day-190-k-numbers-greater-than-or-equal-to-k
title: "K Numbers Greater Than or Equal to K"
description: "The number of elements above a threshold can equal the threshold itself."
date: 2021-05-28
tags: [Teaching Kids Programming, Binary search]
lesson:
  day: 190
  titleZh: "二分查找确定大于或等于K的K个数"
  seconds: 1694
  youtube: "AFigcWSibLs"
  bilibili: https://www.bilibili.com/video/BV1Co4y117tD/
  helloacm: https://helloacm.com/teaching-kids-programming-k-numbers-greater-than-or-equal-to-k-using-binary-search/
  practice: https://leetcode.com/problems/special-array-with-x-elements-greater-than-or-equal-x/
---

The number of elements above a threshold can equal the threshold itself.

For `[0, 4, 3, 0, 4]`, exactly three values are at least 3. Raising the threshold can never increase the count, so once the count falls below the threshold there is no larger solution.

Try `[1, 1]`: the count jumps past equality. A search still needs to check its final candidate.
