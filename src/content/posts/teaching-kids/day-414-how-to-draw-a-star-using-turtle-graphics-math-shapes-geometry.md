---
slug: teaching-kids-day-414-how-to-draw-a-star-using-turtle-graphics-math-shapes-geometry
title: "How to Draw a Star using Turtle Graphics? (Math, Shapes, Geometry)"
description: "Why does a five-pointed star need a larger turn than a pentagon?"
date: 2022-02-26
updated: 2026-12-28
tags: [Teaching Kids Programming, Turtle graphics, Star polygons, Turning angles, Geometry]
lesson:
  day: 414
  titleZh: "用LOGO语言画五角星(数学几何, 海龟作图)"
  seconds: 1054
  youtube: "tBr2l2e4_Pc"
  bilibili: https://www.bilibili.com/video/BV1wm4y1R7zg/
  xigua: https://www.ixigua.com/7069143301185602085
  helloacm: https://helloacm.com/teaching-kids-programming-how-to-draw-a-star-using-turtle-graphics-math-shapes-geometry/
  practice: https://leetcode.com/problems/walking-robot-simulation/
  related: [406, 417, 420]
---

Why does a five-pointed star need a larger turn than a pentagon?

A regular pentagon advances one fifth of a full turn at each corner. To draw a star, connect every second vertex instead. Turn 144 degrees after each of five equal forward moves.

The turtle turns through 720 degrees before returning to its original heading. Compare that with the 360 degrees of the pentagon.

The jump of two vertices eventually reaches all five because 2 and 5 [share no factor greater than one](/posts/teaching-kids-day-13-algos-of-greatest-common-divisor-and-least-common-multiples). Try the same jump around six vertices: the turtle returns after visiting only three of them.

Draw the five points of the star on a circle and number them 0 to 4. Stepping by two gives `0, 2, 4, 1, 3, 0`. The list tells us exactly when to stop drawing.
