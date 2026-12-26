---
slug: teaching-kids-day-405-algorithm-to-compute-the-smallest-value-of-the-rearranged-number-math
title: "Algorithm to Compute the Smallest Value of the Rearranged Number (Math)"
description: "How do we make the smallest possible integer from a fixed set of digits?"
date: 2022-02-12
updated: 2026-12-26
tags: [Teaching Kids Programming, Greedy algorithms, Digit rearrangement, Sorting, Leading zeros]
lesson:
  day: 405
  titleZh: "重排数字的最小值(数学)"
  seconds: 868
  youtube: "nj5ooE5Kfko"
  bilibili: https://www.bilibili.com/video/BV1sL4y137Hr/
  xigua: https://www.ixigua.com/7063926712068735525
  helloacm: https://helloacm.com/teaching-kids-programming-smallest-value-of-the-rearranged-number/
  leetcode: https://leetcode.com/problems/smallest-value-of-the-rearranged-number/
  related: [576, 539, 629]
---

How do we make the smallest possible integer from a fixed set of digits?

For 31020, sorting gives `00123`, but leading zeroes are forbidden. Move the first nonzero digit to the front, leaving `10023`.

For -31020 [the goal reverses](/posts/teaching-kids-day-203-maximum-number-by-inserting-five): a larger magnitude makes a smaller signed number, so use -32100. Handle the input zero without searching for a nonzero digit.

A digit that moves into the first position must pay the highest place value. After moving the smallest nonzero digit there, leave all available zeroes immediately behind it so the remaining larger digits have as little weight as possible.

Try `50005`. The first nonzero digit can only be 5. To minimise the rest we put all three zeroes before the remaining 5, so this input is already the smallest legal arrangement.
