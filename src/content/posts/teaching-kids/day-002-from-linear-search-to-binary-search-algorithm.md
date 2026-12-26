---
slug: teaching-kids-day-2-from-linear-search-to-binary-search-algorithm
title: "From Linear Search to Binary Search Algorithm"
description: "How much of a list can we rule out with one comparison?"
date: 2020-11-23
updated: 2026-12-26
tags: [Teaching Kids Programming, Binary search, Linear search, Sorted arrays, Time complexity]
lesson:
  day: 2
  titleZh: "线性搜索到二分查找"
  seconds: 760
  youtube: "nGzWpefKYAo"
  bilibili: https://www.bilibili.com/video/BV1Pi4y157vf/
  helloacm: https://helloacm.com/teaching-kids-programming-from-linear-search-to-binary-search-algorithm/
  justyy: https://justyy.com/archives/69940
  practice: https://leetcode.com/problems/binary-search/
  related: [18, 27, 56]
---

How much of a list can we rule out with one comparison?

Look for 17 in `[3, 5, 8, 12, 17, 21, 25]`. A linear scan checks five numbers. Binary search sees 12, then 21, then 17. Each miss discards a whole block because the numbers are in order.

Swap 5 and 17. Follow the same decisions and notice exactly where the argument for discarding a block fails.

After the swap, 17 is to the left of 12. The first comparison sends us right and discards the answer, even though every subsequent comparison is performed correctly.

Search for 16 in the original list. When the two bounds cross, the gap between 12 and 17 tells us [where 16 belongs](/posts/teaching-kids-day-196-insertion-index-in-sorted-list-bisect-right). Even an unsuccessful search has found something useful.
