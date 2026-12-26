---
slug: teaching-kids-day-581-distinct-prime-factors-of-product-of-array-math
title: "Distinct Prime Factors of Product of Array (Math)"
description: "We can count the different prime factors of a product without ever forming the product."
date: 2023-04-01
updated: 2026-12-26
tags: [Teaching Kids Programming, Number theory, Prime factors, Arrays, Hash sets]
lesson:
  day: 581
  titleZh: "数数组乘积的不同质数因子数(数学)"
  seconds: 756
  youtube: "urgtn2m9Fko"
  bilibili: https://www.bilibili.com/video/BV1aX4y167Rc/
  xigua: https://www.ixigua.com/7219414590591861283
  helloacm: https://helloacm.com/teaching-kids-programming-distinct-prime-factors-of-product-of-array/
  leetcode: https://leetcode.com/problems/distinct-prime-factors-of-product-of-array/
  related: [146, 90, 320]
---

We can count the different prime factors of a product without ever forming the product.

For `[12, 15, 25]`, the first number contributes 2 and 3. The second contributes 3 and 5, and the last repeats 5. The [combined set](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) is `{2, 3, 5}`.

For these small integers, remove repeated copies of each divisor as you find it. The multiplicities do not change the set.

Try adding another 12 to the example. It increases the number of copies of 2 and 3 in the product but introduces no new prime. The distinct count should therefore stay at three.

After dividing out a small prime, remove all its remaining copies before moving on. For 72, dividing by 2 three times leaves 9. The set still receives 2 only once.
