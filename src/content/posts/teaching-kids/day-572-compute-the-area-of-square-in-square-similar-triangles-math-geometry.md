---
slug: teaching-kids-day-572-compute-the-area-of-square-in-square-similar-triangles-math-geometry
title: "Compute the Area of Square in Square (Similar Triangles, Math, Geometry)"
description: "How can we measure a tilted square without measuring its tilted sides directly?"
date: 2023-02-27
updated: 2026-12-26
tags: [Teaching Kids Programming, Geometry, Squares, Similar triangles, Area]
lesson:
  day: 572
  titleZh: "计算内部正方形的面积(相似三角形, 数学, 几何)"
  seconds: 1283
  youtube: "42N8-Qy4xUA"
  bilibili: https://www.bilibili.com/video/BV1pM411s77W/
  xigua: https://www.ixigua.com/7207926193385898557
  helloacm: https://helloacm.com/teaching-kids-programming-compute-the-area-of-square-in-square-similar-triangle-math-geometry/
  practice: https://leetcode.com/problems/valid-square/
  related: [503, 570, 50]
---

How can we measure a tilted square without measuring its tilted sides directly?

Start with an outer square of side 3. Join points one unit along each successive side, measured in the same direction around the boundary. Each corner triangle has perpendicular legs 1 and 2, so its area is 1.

The four corners leave an area of `9 - 4 = 5`. Check by squaring the length of one tilted side.

From one tilted corner to the next, the horizontal and vertical changes have magnitudes 1 and 2. Pythagoras gives a squared side length of `1² + 2² = 5`. For a square this is already the area, so we never need to approximate the side length.

The distance test in the linked exercise gives a second check. A square of area 5 has four squared side lengths of 5 and two squared diagonal lengths of 10. No square roots are needed.
