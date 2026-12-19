---
slug: teaching-kids-day-493-maximum-sum-of-k-numbers-from-front-and-back-of-array-prefix-suffix-sum-algorithm
title: "Maximum Sum of K Numbers from Front and Back of Array (Prefix/Suffix Sum Algorithm)"
description: "How many end-picking choices matter when only the final score counts?"
date: 2022-06-27
tags: [Teaching Kids Programming, Prefix sums]
lesson:
  day: 493
  titleZh: "从数组前后取K个数最大和(前缀后缀和算法)"
  seconds: 800
  youtube: "8YfIqQTzFRQ"
  bilibili: https://www.bilibili.com/video/BV11U4y1Q7aL/
  xigua: https://www.ixigua.com/7114739159243162148
  helloacm: https://helloacm.com/teaching-kids-programming-maximum-sum-of-k-numbers-from-front-and-back-of-array-prefix-suffix-sum-algorithm/
  leetcode: https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/
---

How many end-picking choices matter when only the final score counts?

For three picks there are four splits: take zero, one, two or three from the left and the rest from the right. The order of the moves does not change a split's sum.

Start with all three on the right. Each step adds one left card and returns one right card, letting us compare the four totals in constant extra space.
