---
slug: teaching-kids-day-204-max-product-of-two-numbers
title: "Max Product of Two Numbers"
description: "A pair of negative numbers can beat the two biggest positive values."
date: 2021-06-11
updated: 2026-12-26
tags: [Teaching Kids Programming, Arrays, Maximum product, Sorting, Negative numbers]
lesson:
  day: 204
  titleZh: "数组中最大两数的乘积"
  seconds: 809
  youtube: "kCtePbGeoes"
  bilibili: https://www.bilibili.com/video/BV1SV41147Vj/
  helloacm: https://helloacm.com/teaching-kids-programming-max-product-of-two-numbers/
  practice: https://leetcode.com/problems/maximum-product-of-three-numbers/
  related: [94, 597]
---

A pair of negative numbers can beat the two biggest positive values.

In `[-8, -7, 2, 5]`, the positive pair gives 10 while the negative pair gives 56. After sorting, only the two ends at either side need to be checked.

Can you track the two largest and two smallest entries in one pass? Remember that two positions may carry the same value.

Test with the entries `[-6, -6, 3]`. The answer 36 needs both copies of -6, so [converting to a set](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) before looking for the extremes would remove a valid choice.

The three-number exercise adds a choice. In `[-8, -7, 2, 5]`, pair the two negative values with the largest positive one. The product is `56 × 5 = 280`.
