---
slug: teaching-kids-day-663-n-repeated-element-in-size-2n-array-sorting
title: "N-Repeated Element in Size 2N Array (Sorting)"
description: "Sorting gathers every copy of the repeated number into one block."
date: 2024-02-02
updated: 2026-12-26
tags: [Teaching Kids Programming, Sorting, Arrays, Duplicate detection, Adjacent comparisons]
lesson:
  day: 663
  titleZh: "大小为2N的数组中的N重复元素(排序)"
  seconds: 341
  youtube: "G5lfDotxvTU"
  bilibili: https://www.bilibili.com/video/BV1s4421F7gL/
  xigua: https://www.ixigua.com/7334022057669657129
  helloacm: https://helloacm.com/teaching-kids-programming-n-repeated-element-in-size-2n-array-sorting/
  leetcode: https://leetcode.com/problems/n-repeated-element-in-size-2n-array/
  related: [664, 662, 665]
---

Sorting gathers every copy of the repeated number into one block.

For `[7, 2, 7, 3, 1, 7]`, sorting produces `[1, 2, 3, 7, 7, 7]`. [Adjacent equality](/posts/teaching-kids-day-326-remove-duplicates-from-sorted-array-via-two-pointer-algorithm) identifies the answer. A [block occupying half the list](/posts/teaching-kids-day-666-n-repeated-element-in-size-2n-array-pigeonhole-principle) must also touch at least one of the middle positions.

Compare the sorting cost with using a set. Does the caller need the original order afterwards?

Neither middle position on its own is a safe choice. In `[1, 1, 2, 3]` the repeated value occupies the left half, while in `[1, 2, 3, 3]` it occupies the right half. Checking neighbours resolves the ambiguity.

With six sorted entries, the repeated block of three must contain index 2 or index 3, counting from zero. If those candidates differ, check their neighbours to discover which belongs to the repeated block.
