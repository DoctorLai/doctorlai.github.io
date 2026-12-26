---
slug: teaching-kids-day-346-bubble-sort-implementation-in-python-simple-sorting-algorithm
title: "Bubble Sort Implementation in Python (Simple Sorting Algorithm)"
description: "What does one complete bubble-sort pass guarantee?"
date: 2021-12-01
updated: 2026-12-26
tags: [Teaching Kids Programming, Sorting, Bubble sort, Adjacent swaps, Python]
lesson:
  day: 346
  titleZh: "简单排序之冒泡排序算法 (Python)"
  seconds: 1040
  youtube: "fY3dd_AyJMU"
  bilibili: https://www.bilibili.com/video/BV1zU4y1T7WB/
  xigua: https://www.ixigua.com/7037021135887827486
  helloacm: https://helloacm.com/teaching-kids-programming-bubble-sorting-simple-sorting-algorithm/
  leetcode: https://leetcode.com/problems/sort-an-array/
  related: [347, 348, 603]
---

What does one complete bubble-sort pass guarantee?

Scan `[4, 2, 3, 1]`, swapping inverted neighbours. The successive swaps carry 4 to the final slot. That position never needs another comparison.

Shorten the unsorted range after each pass. If a full pass makes no swaps, every [neighbouring pair is already in order](/posts/teaching-kids-day-68-algorithm-to-check-if-array-is-monotonic) and the algorithm can stop.

Trace the [number of swaps](/posts/teaching-kids-day-18-introduction-to-algorithmic-complexity) on a sorted list and on a reversed list. A flag lets the first input finish after a single pass, whereas the second needs every neighbouring pair to cross eventually.

During a left-to-right pass, a large value can travel all the way to the end. A small value moving left can advance only one position per pass. Put 1 at the very end of an otherwise sorted list to see the difference.
