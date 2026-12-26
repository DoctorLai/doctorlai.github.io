---
slug: teaching-kids-day-541-minimum-cuts-to-divide-a-circle-math-geometry
title: "Minimum Cuts to Divide a Circle (Math, Geometry)"
description: "Why can six equal slices take fewer cuts than five?"
date: 2022-11-27
updated: 2026-12-26
tags: [Teaching Kids Programming, Geometry, Circles, Diameters, Parity]
lesson:
  day: 541
  titleZh: "分割圆的最小割数(数学/几何)"
  seconds: 352
  youtube: "XLUwvd6Jk-0"
  bilibili: https://www.bilibili.com/video/BV1bR4y1y7na/
  xigua: https://www.ixigua.com/7171558981717099039
  helloacm: https://helloacm.com/teaching-kids-programming-minimum-cuts-to-divide-a-circle/
  leetcode: https://leetcode.com/problems/minimum-cuts-to-divide-a-circle/
  related: [602]
---

Why can six equal slices take fewer cuts than five?

A diameter draws two opposite radii in one cut. Six equally spaced boundaries come in three opposite pairs, so three diameters suffice. With five slices no two boundary rays are opposite, so each needs its own radius cut.

One slice is the special case. The circle already has the required shape without a cut.

Draw the boundaries for three and four equal slices on two paper circles. Going from three slices to four actually reduces the number of cuts, because four boundary rays can share two straight lines.

For odd `n` greater than one, a ray directly opposite a boundary would land halfway through a slice. A diameter would cut that slice again. Drawing five equal sectors makes this easy to see.
