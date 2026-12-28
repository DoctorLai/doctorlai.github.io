---
slug: teaching-kids-day-253-algorithm-to-determine-three-divisors-numbers
title: "Algorithm to Determine Three Divisors Numbers"
description: "A number with three positive divisors has a very particular shape."
date: 2021-08-05
updated: 2026-12-28
tags: [Teaching Kids Programming, Number theory, Divisors, Prime numbers, Perfect squares]
lesson:
  day: 253
  titleZh: "三除数"
  seconds: 1005
  youtube: "7ZAkJAsXK6k"
  bilibili: https://www.bilibili.com/video/BV1qP4y1x7ja/
  helloacm: https://helloacm.com/teaching-kids-programming-three-divisors/
  leetcode: https://leetcode.com/problems/three-divisors/
  related: [146, 96]
---

A number with three positive divisors has a very particular shape.

The divisors of 49 are 1, 7 and 49. Divisors normally arrive in pairs; an odd count needs a [square root](/posts/teaching-kids-day-49-binary-search-algorithm-to-compute-the-square-root) that pairs with itself. To have just one interior divisor, that root must be prime.

Compare 49 with 36. Both are squares, but 36 has several more [factor pairs](/posts/teaching-kids-day-529-number-of-common-factors-bruteforce-algorithm-plus-greatest-common-divisor).

The smallest example is 4, with divisors 1, 2 and 4. The number 1 also has an odd divisor count, but its square root is not prime, so the extra test really matters.

Compare 25 and 36. Each is a square, but 25 has only `1, 5, 25` as divisors. The root of 36 is composite, so 2 and 3 already supply extra divisors.

Once you have the square root, [trial division with 6k ± 1](/posts/2026/optimising-prime-testing) is a quick way to check that it's prime.
