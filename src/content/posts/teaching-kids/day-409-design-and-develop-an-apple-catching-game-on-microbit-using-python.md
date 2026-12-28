---
slug: teaching-kids-day-409-design-and-develop-an-apple-catching-game-on-microbit-using-python
title: "Design and Develop an Apple Catching Game on Microbit using Python"
description: "What state does a five-column apple-catching game need?"
date: 2022-02-17
updated: 2026-12-28
tags: [Teaching Kids Programming, micro:bit, Python, Game loop, Button input]
lesson:
  day: 409
  titleZh: "Microbit 游戏编程之吃苹果 (Python)"
  seconds: 2042
  youtube: "WySLvLMEoZ0"
  bilibili: https://www.bilibili.com/video/BV15u411X7Xw/
  xigua: https://www.ixigua.com/7065824507780399623
  helloacm: https://helloacm.com/teaching-kids-programming-design-and-develop-an-apple-catching-game-on-microbit-using-python/
  justyy: https://justyy.com/archives/31381
  practice: https://leetcode.com/problems/walking-robot-simulation/
  related: [410, 408, 418]
---

What [state](/posts/teaching-kids-day-390-define-tic-tac-toe-using-game-theory-terminologies) does a five-column apple-catching game need?

Keep the falling apple's column and row and the bowl's column on the bottom row. On each tick, read the buttons, limit the bowl to columns 0 through 4 and advance the apple.

When the apple reaches the bowl's row, compare columns before resetting it. Try an apple in column zero to check the boundary controls.

A quick test for the left and right controls is to press the same button repeatedly. Even at the edge, the column must stay inside the five-column display.

```python
def move(column, step):
    return max(0, min(4, column + step))


print(move(0, -1), move(2, 1), move(4, 1))  # 0 3 4
```

Test a catch on the very last tick. If the apple reaches the bottom in the same tick that the bowl moves underneath it, checking the catch before or after reading the button gives different results.
