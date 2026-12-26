---
slug: teaching-kids-day-289-count-number-of-pairs-with-absolute-difference-k
title: "Count Number of Pairs With Absolute Difference K"
description: "How many earlier numbers can pair with the current number at distance k?"
date: 2021-09-19
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Pair counting, Absolute difference, Frequency counting]
lesson:
  day: 289
  titleZh: "绝对差值为K的数组对"
  seconds: 761
  youtube: "ksiDzheXHkQ"
  bilibili: https://www.bilibili.com/video/BV1Xf4y1c7cA/
  helloacm: https://helloacm.com/teaching-kids-programming-count-number-of-pairs-with-absolute-difference-k/
  leetcode: https://leetcode.com/problems/count-number-of-pairs-with-absolute-difference-k/
  related: [368, 248, 705]
---

How many earlier numbers can pair with the current number at distance k?

For `[1, 3, 3, 5]` and `k = 2`, each 3 pairs with 1. The final 5 pairs with both threes, bringing the total to four.

Look up both `x - k` and `x + k` before [incrementing the frequency](/posts/teaching-kids-day-251-implement-the-counter-method-in-python) of x. If adapting the method to zero distance, these two lookups coincide.

With distance zero, the pair must consist of equal values. Three copies of 5 give three [choices of two indices](/posts/teaching-kids-day-519-three-algorithms-to-compute-the-combination-number-recursion-dynamic-programming-math), not six. Each arrival needs a single lookup of its earlier copies.

Try reading the values in reverse order. A pair formerly counted when the larger value arrived might now be counted when the smaller arrives. The total must be unchanged because absolute difference ignores order.
