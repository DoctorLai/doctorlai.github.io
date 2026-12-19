---
slug: teaching-kids-day-58-using-binary-search-to-find-k-th-largest-number-in-array
title: "Using Binary Search to Find K-th Largest Number in Array"
description: "Can we search for a value even when the array is unsorted?"
date: 2021-01-16
tags: [Teaching Kids Programming, Binary search]
lesson:
  day: 58
  titleZh: "二分查找算法求第K大数组元素"
  seconds: 998
  youtube: "MAqFlSQ7bYw"
  bilibili: https://www.bilibili.com/video/BV1Af4y1k7s6/
  helloacm: https://helloacm.com/teaching-kids-programming-using-binary-search-to-find-k-th-largest-number-in-array/
  leetcode: https://leetcode.com/problems/kth-largest-element-in-an-array/
---

Can we search for a value even when the array is unsorted?

For `[9, 1, 7, 7, 3]`, three values are at least 7 but only one is at least 8. The largest threshold met by three or more values is therefore 7, the third largest.

Binary search the integer thresholds. Each count still scans the array, so consider how a wide value range affects the cost.
