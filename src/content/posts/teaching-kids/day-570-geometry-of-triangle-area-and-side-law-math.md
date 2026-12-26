---
slug: teaching-kids-day-570-geometry-of-triangle-area-and-side-law-math
title: "Geometry of Triangle Area and Side Law (Math)"
description: "A triangle's height must be perpendicular to the chosen base."
date: 2023-02-23
updated: 2026-12-26
tags: [Teaching Kids Programming, Geometry, Triangles, Area, Perpendicular height]
lesson:
  day: 570
  titleZh: "三角形面积几何与边定理(数学)"
  seconds: 709
  youtube: "aZ6jQSRmC0w"
  bilibili: https://www.bilibili.com/video/BV1fs4y1j7T3/
  xigua: https://www.ixigua.com/7204909137921049146
  helloacm: https://helloacm.com/teaching-kids-programming-geometry-of-triangle-area-and-side-law/
  practice: https://leetcode.com/problems/largest-triangle-area/
  related: [50, 572, 699]
---

A triangle's height must be perpendicular to the chosen base.

With a base of 8 and height 3, the area is 12. Sliding the top vertex parallel to the base changes both sloping sides but preserves the height, so the area stays fixed.

Draw a second copy to form a parallelogram. This gives a geometric reason for the factor of one half.

The perpendicular height can meet an extension of the base outside the triangle. Draw an obtuse triangle and extend the base with a dotted line. The area rule still works even though the altitude falls outside the outline.

With [three points on a line](/posts/teaching-kids-day-226-max-number-of-points-on-a-line) the perpendicular height is zero, so the area is zero too. In the largest-triangle exercise we can leave such triples in the search without giving them a special score.
