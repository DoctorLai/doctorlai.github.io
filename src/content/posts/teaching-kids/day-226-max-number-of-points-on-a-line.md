---
slug: teaching-kids-day-226-max-number-of-points-on-a-line
title: "Max Number of Points on a Line"
description: "Which other points lie on the same line through a chosen anchor?"
date: 2021-07-03
updated: 2026-12-26
tags: [Teaching Kids Programming, Geometry, Collinearity, Slopes, Greatest common divisor]
lesson:
  day: 226
  titleZh: "求一条直线上最多的点数"
  seconds: 1318
  youtube: "OLQjEajzVPU"
  bilibili: https://www.bilibili.com/video/BV1ZV411p7o9/
  helloacm: https://helloacm.com/teaching-kids-programming-max-number-of-points-on-a-line/
  practice: https://leetcode.com/problems/max-points-on-a-line/
  related: [503, 13]
---

Which other points lie on the same line through a chosen anchor?

From `(1, 1)` the displacements to `(3, 2)` and `(5, 3)` are `(2, 1)` and `(4, 2)`. Divide both coordinates by their [common divisor](/posts/teaching-kids-day-529-number-of-common-factors-bruteforce-algorithm-plus-greatest-common-divisor) to obtain the same direction key.

Normalise the sign so opposite directions share a line. Integer pairs also represent vertical lines without dividing by zero.

A point coinciding with the anchor gives the displacement `(0, 0)`, which has no direction. If duplicates are permitted, count those separately and add them to the largest direction group at that anchor.

Points on opposite sides of the anchor give directions with opposite signs. Normalise `(2, 1)` and `(-2, -1)` to the same key before counting, or one straight line will appear to be two.
