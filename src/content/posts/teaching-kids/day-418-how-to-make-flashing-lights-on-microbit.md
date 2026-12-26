---
slug: teaching-kids-day-418-how-to-make-flashing-lights-on-microbit
title: "How to Make Flashing Lights on Microbit?"
description: "A flashing display is a sequence of still pictures."
date: 2022-03-03
updated: 2026-12-26
tags: [Teaching Kids Programming, micro:bit, LED display, Nested loops, Animation]
lesson:
  day: 418
  titleZh: "Microbit上闪烁的屏幕灯"
  seconds: 401
  youtube: "21aItqYNrTA"
  bilibili: https://www.bilibili.com/video/BV1BR4y157Tq/
  xigua: https://www.ixigua.com/7070989208365564446
  helloacm: https://helloacm.com/teaching-kids-programming-how-to-make-flashing-lights-on-microbit/
  justyy: https://justyy.com/archives/31308
  practice: https://leetcode.com/problems/game-of-life/
  related: [408, 409]
---

A flashing display is a sequence of still pictures.

Visit the 25 positions on the micro:bit display with a row loop and a column loop. At each position choose whether the pixel should be on or off. Pause after a complete frame, then draw another.

Try using several brightness levels instead of two states in the simulator. In the linked grid exercise, the previous frame determines the next one instead of a random choice.

For testing, replace the random choices with an L shape along the left and bottom edges. If the programmer has [mixed up rows and columns](/posts/teaching-kids-day-55-algorithm-to-transpose-a-matrix), the picture will run along the top and right edges instead.

Try alternating a picture with its opposite. Each pixel that was on becomes off and vice versa. After two updates the original picture should return, giving us a repeatable check on all 25 positions.
