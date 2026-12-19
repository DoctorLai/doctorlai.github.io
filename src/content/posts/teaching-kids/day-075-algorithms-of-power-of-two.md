---
slug: teaching-kids-day-75-algorithms-of-power-of-two
title: "Algorithms of Power of Two"
description: "A positive power of two has exactly one set bit."
date: 2021-02-02
tags: [Teaching Kids Programming, Bit manipulation]
lesson:
  day: 75
  titleZh: "整数是否为2次冪的算法"
  seconds: 1217
  youtube: "1oK7I3V7F9k"
  bilibili: https://www.bilibili.com/video/BV1kA411u7xD/
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-of-power-of-two/
  leetcode: https://leetcode.com/problems/power-of-two/
---

A positive power of two has exactly one set bit.

Subtracting one turns `1000` into `0111`. The two representations have no set bit in common. With `1100`, subtracting one leaves `1011`, so the highest bit survives the AND.

Test `n > 0` before checking whether `n & (n - 1)` is zero. Why would zero otherwise pass?
