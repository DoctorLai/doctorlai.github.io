---
slug: teaching-kids-day-326-remove-duplicates-from-sorted-array-via-two-pointer-algorithm
title: "Remove Duplicates from Sorted Array via Two Pointer Algorithm"
description: "A sorted array places all copies of each value next to one another."
date: 2021-11-06
updated: 2026-12-26
tags: [Teaching Kids Programming, Two pointers, Sorted arrays, Duplicate removal, In-place algorithms]
lesson:
  day: 326
  titleZh: "删除有序列表中的重复元素(双指针算法)"
  seconds: 914
  youtube: "ouOXrQM3S_M"
  bilibili: https://www.bilibili.com/video/BV1JU4y1M75e/
  xigua: https://www.ixigua.com/7027573358229193229
  helloacm: https://helloacm.com/teaching-kids-programming-remove-duplicates-from-sorted-array/
  leetcode: https://leetcode.com/problems/remove-duplicates-from-sorted-array/
  related: [254, 659]
---

A sorted array places all copies of each value next to one another.

Keep the first item and write a new one only when it differs from the last kept item. Scanning `[1, 1, 2, 2, 5]` produces the prefix `[1, 2, 5]`.

The write pointer never passes the read pointer, so an [in-place update](/posts/teaching-kids-day-429-pass-by-values-references-or-object-references-in-python) cannot hide an unread value. Handle an empty input before keeping the first item.

Try passing an already deduplicated prefix through the same operation again. The length and values should stay unchanged. Reading beyond the returned length would reintroduce stale items from the original array.

After reading a [run of equal values](/posts/teaching-kids-day-318-run-length-encoding-compression-algorithm), the write position advances only once. The gap between the read and write positions measures how many extra copies we have skipped so far.
