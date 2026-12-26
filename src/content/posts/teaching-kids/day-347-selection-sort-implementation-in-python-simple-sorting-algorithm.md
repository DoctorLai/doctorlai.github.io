---
slug: teaching-kids-day-347-selection-sort-implementation-in-python-simple-sorting-algorithm
title: "Selection Sort Implementation in Python (Simple Sorting Algorithm)"
description: "Selection sort decides one final position per pass."
date: 2021-12-02
updated: 2026-12-26
tags: [Teaching Kids Programming, Sorting, Selection sort, Minimum selection, Python]
lesson:
  day: 347
  titleZh: "简单排序之选择排序算法 (Python)"
  seconds: 946
  youtube: "CyD6YjfyDTM"
  bilibili: https://www.bilibili.com/video/BV12b4y1B7Kh/
  xigua: https://www.ixigua.com/7037228495205827103
  helloacm: https://helloacm.com/teaching-kids-programming-selection-sorting-simple-sorting-algorithm/
  leetcode: https://leetcode.com/problems/sort-an-array/
  related: [346, 348]
---

Selection sort decides one final position per pass.

In `[4, 2, 3, 1]` the smallest item is 1. Swap it into the first slot and search only the remaining suffix for the next minimum.

Even an already sorted list still requires those searches in the usual version. Compare its [number of comparisons](/posts/teaching-kids-day-18-introduction-to-algorithmic-complexity) with its much smaller number of swaps.

With four entries there are three comparisons to find the first minimum, two for the next and one for the third. That makes six comparisons but at most three swaps, since the final item is already in its only possible position.

Label equal scores in `[2a, 2b, 1]`. Swapping the minimum with the first entry gives `[1, 2b, 2a]`. The values are sorted, but this version of selection sort has reversed the two equal scores.
