---
slug: teaching-kids-day-70-pythagorean-triplets-in-array-using-two-pointer-or-hash-set
title: "Pythagorean Triplets in Array using Two Pointer or Hash Set"
description: "The largest side of a right triangle gives us a target sum of squares."
date: 2021-01-28
updated: 2026-12-26
tags: [Teaching Kids Programming, Two pointers, Pythagorean triples, Arrays, Hash sets]
lesson:
  day: 70
  titleZh: "在数组中找勾股数的两种算法"
  seconds: 1237
  youtube: "LZrB9094ltg"
  bilibili: https://www.bilibili.com/video/BV1FX4y1N7GZ/
  helloacm: https://helloacm.com/teaching-kids-programming-finding-pythagorean-triplets-in-array-using-two-pointer-or-hash-set/
  practice: https://leetcode.com/problems/sum-of-square-numbers/
  related: [50, 234, 123]
---

The largest side of a right triangle gives us a target sum of squares.

Square and sort `[5, 3, 4, 7]` to get `[9, 16, 25, 49]`. No pair reaches 49. For target 25 the two remaining ends give `9 + 16`.

When the sum is too small advance the smaller end; when too large reduce the larger one. How would a [set of squares](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) replace one pointer?

With positive sides, the hypotenuse must be larger than either leg. After choosing two different positions we can test their squared sum against the set without mistaking either chosen leg for the hypotenuse.

In the sum-of-two-squares exercise the target is supplied directly. For 25, both `0² + 5²` and `3² + 4²` work. Only the second choice gives two positive legs for a triangle.
