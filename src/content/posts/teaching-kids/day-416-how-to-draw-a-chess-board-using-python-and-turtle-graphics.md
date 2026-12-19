---
slug: teaching-kids-day-416-how-to-draw-a-chess-board-using-python-and-turtle-graphics
title: "How to Draw a Chess Board using Python and Turtle Graphics?"
description: "A chessboard pattern needs no separate colour variable for every square."
date: 2022-02-28
tags: [Teaching Kids Programming, Turtle graphics]
lesson:
  day: 416
  titleZh: "画个国际象棋棋盘(海龟作图, LOGO语言, 实心方块)"
  seconds: 595
  youtube: "rG9Vgqxy2EY"
  bilibili: https://www.bilibili.com/video/BV12u411D7Xe/
  xigua: https://www.ixigua.com/7069882176162136612
  helloacm: https://helloacm.com/teaching-kids-programming-how-to-draw-a-chess-board-using-python-and-turtle-graphics/
  practice: https://leetcode.com/problems/determine-color-of-a-chessboard-square/
---

A chessboard pattern needs no separate colour variable for every square.

Number the rows and columns from zero. The parity of `row + column` changes whenever we move horizontally or vertically by one square. Squares on the same diagonal retain their colour.

Use nested loops to position the turtle at each corner before filling the square. Check that the first square changes colour on the next row.
