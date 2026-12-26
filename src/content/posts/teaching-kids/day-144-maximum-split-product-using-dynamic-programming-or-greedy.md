---
slug: teaching-kids-day-144-maximum-split-product-using-dynamic-programming-or-greedy
title: "Maximum Split Product using Dynamic Programming or Greedy"
description: "Which split of a positive integer gives the largest product?"
date: 2021-04-12
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Integer break, Maximum product, Greedy algorithms]
lesson:
  day: 144
  titleZh: "拆分整数得到最大乘积的算法(贪心和动态规划)"
  seconds: 1310
  youtube: "vDTtSFKDGWM"
  bilibili: https://www.bilibili.com/video/BV1JV411H7cB/
  helloacm: https://helloacm.com/teaching-kids-programming-maximum-product-by-splitting-integer-using-dynamic-programming-or-greedy-algorithm/
  practice: https://leetcode.com/problems/integer-break/
  related: [362, 107]
---

Which split of a positive integer gives the largest product?

For 10, two fives give 25 while `3 × 3 × 4` gives 36. A table can try each first part and compare leaving the remainder whole with splitting it again.

For a [greedy shortcut](/posts/teaching-kids-day-30-greedy-algorithm-of-buying-cars), a part of at least 5 improves when split into 3 and the rest. Avoid a final 1 by turning `3 + 1` into `2 + 2`.

Compare two ways of using the last four units. Keeping 4 or taking two 2s gives the same product, while taking a 3 and a 1 reduces it. This is the small exception to watch for when repeatedly taking threes.

Why split a part of size 5 or more? Replacing `x` by 3 and `x - 3` changes its contribution from `x` to `3(x - 3)`. Even at 5 that is an improvement, from 5 to 6.
