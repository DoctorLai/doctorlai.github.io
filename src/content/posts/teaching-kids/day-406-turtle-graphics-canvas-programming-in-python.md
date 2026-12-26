---
slug: teaching-kids-day-406-turtle-graphics-canvas-programming-in-python
title: "Turtle Graphics/Canvas Programming in Python"
description: "A turtle remembers its position and the direction it is facing."
date: 2022-02-13
updated: 2026-12-26
tags: [Teaching Kids Programming, Turtle graphics, Python, Coordinates, Drawing commands]
lesson:
  day: 406
  titleZh: "海龟作图 Turtle in Python"
  seconds: 839
  youtube: "hYmz8HYEkxo"
  bilibili: https://www.bilibili.com/video/BV1V34y1C7Ag/
  xigua: https://www.ixigua.com/7064295205012242957
  helloacm: https://helloacm.com/teaching-kids-programming-turtle-graphics-canvas-programming-in-python/
  practice: https://leetcode.com/problems/walking-robot-simulation/
  related: [414, 416, 417]
---

A turtle remembers its position and the direction it is facing.

Move forward 40 units and turn left 90 degrees. Repeat the pair four times to draw a square. The total turn is 360 degrees, so the turtle ends with its original heading.

Now use six equal sides. Predict the turn from the number of sides before running the loop.

For a hexagon the turn is `360 / 6 = 60` degrees. This is the exterior turn the turtle makes, not the interior angle of 120 degrees between two sides. Draw an arrow along an edge to see the difference.

Track the heading separately from the position. A full turn leaves both unchanged, but walking forward and then turning around changes both. To retrace the line, the turtle must now walk back the same distance.
