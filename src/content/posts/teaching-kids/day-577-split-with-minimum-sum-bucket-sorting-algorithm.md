---
slug: teaching-kids-day-577-split-with-minimum-sum-bucket-sorting-algorithm
title: "Split With Minimum Sum (Bucket Sorting Algorithm)"
description: "A digit sort needs only ten buckets."
date: 2023-03-18
updated: 2026-12-26
tags: [Teaching Kids Programming, Sorting, Bucket sort, Decimal digits, Minimum sum]
lesson:
  day: 577
  titleZh: "整数最小总和拆分算法(桶排序)"
  seconds: 874
  youtube: "R0KOK0CgSMo"
  bilibili: https://www.bilibili.com/video/BV1G84y1G7Fe/
  xigua: https://www.ixigua.com/7213843467833704997
  helloacm: https://helloacm.com/teaching-kids-programming-split-with-minimum-sum-bucket-sorting-algorithm/
  leetcode: https://leetcode.com/problems/split-with-minimum-sum/
  related: [576, 578, 350]
---

A digit sort needs only ten buckets.

For 41023, record one occurrence each of 0, 1, 2, 3 and 4. Visit the buckets in order and alternately [append their digits](/posts/teaching-kids-day-120-bfs-algorithm-to-sum-root-to-leaf-numbers-in-binary-tree) to two running numbers. This gives `024` and `13`, worth 37 together.

Leading zeroes are allowed in the split. A bucket table avoids comparing digits against one another.

A [count of zero](/posts/teaching-kids-day-251-implement-the-counter-method-in-python) means that the digit never appeared. A digit with value zero is different: it uses a position and changes which number receives the next digit. Test both `1234` and `10234`.

Two copies of a digit may go to different numbers. Starting with digits `1, 1, 2, 2` gives 12 and 12. Recording only whether each bucket was occupied would lose both second copies.
