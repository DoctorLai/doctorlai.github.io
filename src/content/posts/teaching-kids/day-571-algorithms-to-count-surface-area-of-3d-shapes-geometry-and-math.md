---
slug: teaching-kids-day-571-algorithms-to-count-surface-area-of-3d-shapes-geometry-and-math
title: "Algorithms to Count Surface Area of 3D Shapes (Geometry and Math)"
description: "A stack of cubes hides faces both vertically and horizontally."
date: 2023-02-26
updated: 2026-12-26
tags: [Teaching Kids Programming, Matrices, Cubes, Surface area, Geometry]
lesson:
  day: 571
  titleZh: "计算3D形状表面积的算法(几何和数学)"
  seconds: 971
  youtube: "Lq6rxJAo3YQ"
  bilibili: https://www.bilibili.com/video/BV1w84y1K77i/
  xigua: https://www.ixigua.com/7205910381523370507
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-count-surface-area-of-3d-shapes-geometry-and-math/
  leetcode: https://leetcode.com/problems/surface-area-of-3d-shapes/
  related: [260, 570]
---

A stack of cubes hides faces both vertically and horizontally.

A tower of height 2 has ten exposed faces. Put a single cube beside it and two more faces become hidden, giving `10 + 6 - 2 = 14`.

For neighbouring towers, the number of touching pairs is the smaller height. Count each shared boundary only once and subtract two faces per pair.

An isolated column of height `h` contributes four vertical strips and two end faces, giving `4h + 2` for positive h. A column of height zero has no faces at all. It needs to be skipped before using the formula.

Put a tower of height 3 beside one of height 2. Only the lower two cubes of the taller tower touch a neighbour. Two shared squares hide four faces, while the top cube keeps its exposed side.
