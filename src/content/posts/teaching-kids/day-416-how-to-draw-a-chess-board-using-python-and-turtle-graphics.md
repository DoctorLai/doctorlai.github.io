---
slug: teaching-kids-day-416-how-to-draw-a-chess-board-using-python-and-turtle-graphics
title: "How to Draw a Chess Board using Python and Turtle Graphics?"
description: "A chessboard pattern needs no separate colour variable for every square."
date: 2022-02-28
updated: 2026-12-28
tags: [Teaching Kids Programming, Turtle graphics, Chessboard, Parity, Python]
lesson:
  day: 416
  titleZh: "画个国际象棋棋盘(海龟作图, LOGO语言, 实心方块)"
  seconds: 595
  youtube: "rG9Vgqxy2EY"
  bilibili: https://www.bilibili.com/video/BV12u411D7Xe/
  xigua: https://www.ixigua.com/7069882176162136612
  helloacm: https://helloacm.com/teaching-kids-programming-how-to-draw-a-chess-board-using-python-and-turtle-graphics/
  practice: https://leetcode.com/problems/determine-color-of-a-chessboard-square/
  related: [406, 417, 414]
---

A chessboard pattern needs no separate colour variable for every square.

Number the rows and columns from zero. The parity of `row + column` changes whenever we move horizontally or vertically by one square. Squares on the [same diagonal](/posts/teaching-kids-day-31-backtracking-algorithm-to-solve-n-queen-problem) retain their colour.

Use nested loops to position the turtle at each corner before filling the square. Check that the first square changes colour on the next row.

A row of eight squares alternates between two parity values. Moving down one row reverses the pattern without changing the column calculation.

```python
def draw_row(r):
    return "".join(".#"[(r + c) % 2] for c in range(8))


print(draw_row(0), draw_row(1))  # .#.#.#.# #.#.#.#.
```

In chess notation, a1 is dark. Number the files a through h from 1 to 8. The sum for c5 is `3 + 5 = 8`, even like the sum for a1, so c5 is dark too.
