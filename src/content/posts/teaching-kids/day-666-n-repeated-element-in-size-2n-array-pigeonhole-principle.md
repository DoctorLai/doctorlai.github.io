---
slug: teaching-kids-day-666-n-repeated-element-in-size-2n-array-pigeonhole-principle
title: "N-Repeated Element in Size 2N Array (Pigeonhole Principle)"
description: "How far apart can all copies of a value be if it fills half the array?"
date: 2024-02-19
tags: [Teaching Kids Programming, Arrays]
lesson:
  day: 666
  titleZh: "大小为2N的数组中的N重复元素(鸽巢原理)"
  seconds: 1102
  youtube: "RWVze1YYgrg"
  bilibili: https://www.bilibili.com/video/BV1a1421f7p9/
  xigua: https://www.ixigua.com/7340034971253506612
  helloacm: https://helloacm.com/teaching-kids-programming-n-repeated-element-in-size-2n-array-pigeonhole-principle/
  leetcode: https://leetcode.com/problems/n-repeated-element-in-size-2n-array/
---

How far apart can all copies of a value be if it fills half the array?

With three copies in six positions, gaps of at least three would require positions 0, 3 and 6. The last one is outside the array. Some pair must be closer.

For `n > 2`, check neighbours one and two places apart. A four-element array can have its only matching pair at opposite ends, so check distance three too.
