---
slug: teaching-kids-day-402-remove-one-element-to-make-the-array-strictly-increasing-lis-algorithms
title: "Remove One Element to Make the Array Strictly Increasing (LIS Algorithms)"
description: "One failed comparison gives only two possible deletion candidates."
date: 2022-02-07
updated: 2026-12-26
tags: [Teaching Kids Programming, Arrays, Increasing subsequences, Single deletion, Adjacent comparisons]
lesson:
  day: 402
  titleZh: "删除一个元素使数组严格递增(最长严格递增子序列算法)"
  seconds: 1770
  youtube: "dRtU8gi2xNc"
  bilibili: https://www.bilibili.com/video/BV1tq4y1b74Z/
  xigua: https://www.ixigua.com/7062104796743860743
  helloacm: https://helloacm.com/teaching-kids-programming-remove-one-element-to-make-the-array-strictly-increasing-lis-algorithms/
  leetcode: https://leetcode.com/problems/remove-one-element-to-make-the-array-strictly-increasing/
  related: [108, 68, 322]
---

One failed comparison gives only two possible deletion candidates.

For `[1, 2, 10, 5, 7]`, the first violation is 10 followed by 5. Removing an unrelated element would leave that pair in the same order. Removing 10 works here.

Check both candidate deletions against the entire increasing condition. Equivalently, a strictly increasing [subsequence](/posts/teaching-kids-day-105-is-subsequence-algorithm-via-two-pointer) must contain at least `n - 1` items.

Try `[1, 2, 5, 3, 4]` and `[1, 2, 5, 1, 6]`. In the first list only removing 5 works. In the second we must keep 5 and remove the later 1, so always deleting the larger neighbour would fail.

Two disjoint drops cannot both disappear with one deletion. In `[3, 1, 4, 2]`, removing either member of the first drop leaves `4, 2` together. This gives a quick negative example.
