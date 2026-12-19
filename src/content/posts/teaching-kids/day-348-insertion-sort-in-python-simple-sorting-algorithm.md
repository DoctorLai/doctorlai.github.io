---
slug: teaching-kids-day-348-insertion-sort-in-python-simple-sorting-algorithm
title: "Insertion Sort in Python (Simple Sorting Algorithm)"
description: "Insertion sort keeps a sorted prefix while reading new values one at a time."
date: 2021-12-03
tags: [Teaching Kids Programming, Sorting]
lesson:
  day: 348
  titleZh: "简单排序之插入排序算法 (Python)"
  seconds: 1789
  youtube: "wvX6bJ-pEaQ"
  bilibili: https://www.bilibili.com/video/BV1a44y1h7xz/
  xigua: https://www.ixigua.com/7037622973640999460
  helloacm: https://helloacm.com/teaching-kids-programming-insertion-sort-in-python-simple-sorting-algorithm/
  leetcode: https://leetcode.com/problems/sort-an-array/
---

Insertion sort keeps a sorted prefix while reading new values one at a time.

Insert 3 into `[1, 4, 6]`: save 3, shift 6 and 4 right, then write 3 into the gap. The prefix is now `[1, 3, 4, 6]`.

Shift only values strictly larger than the new one to preserve the order of ties. Try an input that is almost sorted.
