---
slug: teaching-kids-day-408-introduction-to-microbit-programming-in-python
title: "Introduction to Microbit Programming in Python"
description: "A five-by-five display is a small grid we can program one pixel at a time."
date: 2022-02-15
updated: 2026-12-28
tags: [Teaching Kids Programming, micro:bit, Python, LED display, Pixel coordinates]
lesson:
  day: 408
  titleZh: "Microbit 编程入门简介(Python)"
  seconds: 786
  youtube: "MbpJT7c_AwM"
  bilibili: https://www.bilibili.com/video/BV1mi4y1f7hh/
  xigua: https://www.ixigua.com/7065054670393180686
  helloacm: https://helloacm.com/teaching-kids-programming-introduction-to-microbit-programming-in-python/
  justyy: https://justyy.com/archives/30863
  practice: https://leetcode.com/problems/flipping-an-image/
  related: [418, 409]
---

A five-by-five display is a small grid we can program one pixel at a time.

Number the rows and columns from zero. The middle LED is at `(2, 2)`. Lighting `(0, 0)`, `(1, 1)` and the remaining equal-coordinate pairs draws a diagonal.

Try drawing the [opposite diagonal](/posts/teaching-kids-day-246-square-matrix-diagonal-sum) in the micro:bit simulator. Which coordinate should become `4 - x`? The two lines share the centre pixel.

On a five-column display, the coordinates on the opposite diagonal add to four. There is just one position where those coordinates are also equal.

```python
diagonal = [(x, 4 - x) for x in range(5)]
print(diagonal)  # [(0, 4), (1, 3), (2, 2), (3, 1), (4, 0)]
```

To mirror a pattern horizontally, send column `x` to `4 - x` and leave the row alone. The two outside columns swap, while a pixel in the middle column stays where it is.

In 2019, I taught the micro:bit to [a group of children in Cambridge](/posts/2026/teaching-microbit-at-chesterton), using JavaScript instead of Python.
