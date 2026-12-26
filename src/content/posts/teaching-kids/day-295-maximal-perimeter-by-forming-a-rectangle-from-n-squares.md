---
slug: teaching-kids-day-295-maximal-perimeter-by-forming-a-rectangle-from-n-squares
title: "Maximal Perimeter by Forming a Rectangle from N squares"
description: "Which arrangement of six identical squares gives the longer outside boundary?"
date: 2021-09-29
updated: 2026-12-26
tags: [Teaching Kids Programming, Geometry, Rectangles, Perimeter, Factor pairs]
lesson:
  day: 295
  titleZh: "计算把N个小正方形整成大长方形的最大周长"
  seconds: 635
  youtube: "bvRWtGm88VY"
  bilibili: https://www.bilibili.com/video/BV1r64y187so/
  helloacm: https://helloacm.com/teaching-kids-programming-compute-the-maximal-perimeter-by-forming-a-rectangle-from-n-squares/
  practice: https://leetcode.com/problems/construct-the-rectangle/
  related: [260, 294, 534]
---

Which arrangement of six identical squares gives the longer outside boundary?

With side length 3, one row of six makes a 3 by 18 rectangle with perimeter 42. Two rows of three make a 6 by 9 rectangle with perimeter 30.

Both areas are 54. For a fixed number of tiles, compare [factor pairs](/posts/teaching-kids-day-482-backtracking-algorithm-to-find-factor-combinations-math-recursive-depth-first-search) to see why the longest, narrowest arrangement wins.

For twelve unit squares the possible dimensions are 1 by 12, 2 by 6 and 3 by 4, ignoring rotations. Their perimeters are 26, 16 and 14. The pair nearest a square minimises the perimeter instead.

The rectangle exercise asks for sides as close together as possible. For area 20, start at 4, the [integer square root](/posts/teaching-kids-day-49-binary-search-algorithm-to-compute-the-square-root). It divides 20 exactly, producing a 4 by 5 rectangle on the first attempt.
