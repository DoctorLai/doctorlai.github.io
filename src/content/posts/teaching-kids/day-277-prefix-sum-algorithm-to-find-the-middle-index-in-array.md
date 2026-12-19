---
slug: teaching-kids-day-277-prefix-sum-algorithm-to-find-the-middle-index-in-array
title: "Prefix Sum Algorithm to Find the Middle Index in Array"
description: "What does the middle index exclude from the sum on each side?"
date: 2021-09-04
tags: [Teaching Kids Programming, Prefix sums]
lesson:
  day: 277
  titleZh: "前缀和算法计算数组中间索引"
  seconds: 821
  youtube: "BxKgX-6zY_M"
  bilibili: https://www.bilibili.com/video/BV123411i7wJ/
  helloacm: https://helloacm.com/teaching-kids-programming-prefix-sum-algorithm-to-find-the-middle-index-in-array/
  leetcode: https://leetcode.com/problems/find-the-middle-index-in-array/
---

What does the middle index exclude from the sum on each side?

For `[2, 3, -1, 8, 4]`, the entries before 8 sum to 4 and the entry after it also contributes 4. At each index the right sum is the total minus the left sum and the current value.

Test equality before adding the current element to the left. Scanning from the front finds the leftmost answer.
