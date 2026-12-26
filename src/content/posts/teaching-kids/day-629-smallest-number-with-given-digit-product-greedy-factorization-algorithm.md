---
slug: teaching-kids-day-629-smallest-number-with-given-digit-product-greedy-factorization-algorithm
title: "Smallest Number With Given Digit Product (Greedy Factorization Algorithm)"
description: "How small a decimal number can we make if its digits must multiply to 36?"
date: 2023-09-08
updated: 2026-12-26
tags: [Teaching Kids Programming, Greedy algorithms, Factorization, Digit products, Place value]
lesson:
  day: 629
  titleZh: "给定数字乘积的最小数(贪心因子分解算法)"
  seconds: 1470
  youtube: "3fLJkx0cgDU"
  bilibili: https://www.bilibili.com/video/BV1P94y1p7Pk/
  xigua: https://www.ixigua.com/7280251161536365071
  helloacm: https://helloacm.com/teaching-kids-programming-smallest-number-with-given-digit-product-greedy-factorization-algorithm/
  leetcode: https://leetcode.com/problems/smallest-number-with-given-digit-product/
  related: [405, 576]
---

How small a decimal number can we make if its digits must multiply to 36?

The digits 4 and 9 work, as do 6 and 6. Both use fewer positions than 2, 2 and 9, and 49 is smaller than 66.

For the digit-product puzzle, divide by fitting digits from 9 down to 2 and read the collected digits in ascending order. A [leftover factor](/posts/teaching-kids-day-90-ugly-number-detection-algorithm) above one means the requested digits cannot exist.

Test the small boundary cases separately. For a product of 1, the answer is the single digit 1, not an empty string. For 11, no decimal digit greater than one divides the target, so there is no solution.

Among answers with the same digits, put the smallest digit first. For product 24 we can use 3 and 8 or 4 and 6. Sorting each pair gives 38 and 46, and the first differing digit decides the winner.
