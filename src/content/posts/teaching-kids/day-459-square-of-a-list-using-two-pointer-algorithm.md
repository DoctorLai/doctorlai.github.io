---
slug: teaching-kids-day-459-square-of-a-list-using-two-pointer-algorithm
title: "Square of a List using Two Pointer Algorithm"
description: "Squaring a sorted list can put a large value at either end."
date: 2022-04-28
updated: 2026-12-26
tags: [Teaching Kids Programming, Two pointers, Sorted arrays, Perfect squares, Merging]
lesson:
  day: 459
  titleZh: "双指针算法计算列表的平方"
  seconds: 631
  youtube: "I_jyooMQVXQ"
  bilibili: https://www.bilibili.com/video/BV1mu411k7Tn/
  xigua: https://www.ixigua.com/7091764595362267684
  helloacm: https://helloacm.com/teaching-kids-programming-square-of-a-list-using-two-pointer-algorithm/
  leetcode: https://leetcode.com/problems/squares-of-a-sorted-array/
  related: [19, 395]
---

Squaring a sorted list can put a large value at either end.

For `[-5, -2, 1, 4]`, compare the magnitudes of -5 and 4. Write 25 into the last output slot and move the left pointer. Next place 16 from the right.

Fill backwards until [the pointers cross](/posts/teaching-kids-day-123-two-sum-algorithm-when-array-is-sorted). The finished order is `[1, 4, 16, 25]`, with no second sort.

For an all-negative input, the larger square always comes from the left. For an all-positive input, it comes from the right. Testing both extremes helps catch a pointer that moves in the wrong direction.

For `[-5, -1, 2, 4]`, compare 25 with 16 first. Place 25 in the final slot and advance the left end. Filling from the back lets us use the largest remaining square at every step.
