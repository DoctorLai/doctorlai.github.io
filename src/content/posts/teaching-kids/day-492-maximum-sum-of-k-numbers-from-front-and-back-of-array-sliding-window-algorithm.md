---
slug: teaching-kids-day-492-maximum-sum-of-k-numbers-from-front-and-back-of-array-sliding-window-algorithm
title: "Maximum Sum of K Numbers from Front and Back of Array (Sliding Window Algorithm)"
description: "Taking cards from the ends leaves one contiguous block behind."
date: 2022-06-26
tags: [Teaching Kids Programming, Sliding window]
lesson:
  day: 492
  titleZh: "从数组前后取K个数最大和(滑动窗口算法)"
  seconds: 778
  youtube: "SuaWwTyFhqQ"
  bilibili: https://www.bilibili.com/video/BV1bZ4y1e7vT/
  xigua: https://www.ixigua.com/7114223239131464223
  helloacm: https://helloacm.com/teaching-kids-programming-maximum-sum-of-k-numbers-from-front-and-back-of-array-sliding-window/
  leetcode: https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/
---

Taking cards from the ends leaves one contiguous block behind.

For `[1, 2, 3, 4, 5, 6, 1]` and three picks, the four cards left in the middle should have the smallest possible sum. The cheapest block is `[1, 2, 3, 4]`.

Subtract its sum of 10 from the total 22 to get 12. If every card is taken, the leftover block has length zero.
