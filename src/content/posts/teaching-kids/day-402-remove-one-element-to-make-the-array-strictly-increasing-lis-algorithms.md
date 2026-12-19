---
slug: teaching-kids-day-402-remove-one-element-to-make-the-array-strictly-increasing-lis-algorithms
title: "Remove One Element to Make the Array Strictly Increasing (LIS Algorithms)"
description: "One failed comparison gives only two possible deletion candidates."
date: 2022-02-07
tags: [Teaching Kids Programming, Arrays]
lesson:
  day: 402
  titleZh: "删除一个元素使数组严格递增(最长严格递增子序列算法)"
  seconds: 1770
  youtube: "dRtU8gi2xNc"
  bilibili: https://www.bilibili.com/video/BV1tq4y1b74Z/
  xigua: https://www.ixigua.com/7062104796743860743
  helloacm: https://helloacm.com/teaching-kids-programming-remove-one-element-to-make-the-array-strictly-increasing-lis-algorithms/
  leetcode: https://leetcode.com/problems/remove-one-element-to-make-the-array-strictly-increasing/
---

One failed comparison gives only two possible deletion candidates.

For `[1, 2, 10, 5, 7]`, the first violation is 10 followed by 5. Removing an unrelated element would leave that pair in the same order. Removing 10 works here.

Check both candidate deletions against the entire increasing condition. Equivalently, a strictly increasing subsequence must contain at least `n - 1` items.
