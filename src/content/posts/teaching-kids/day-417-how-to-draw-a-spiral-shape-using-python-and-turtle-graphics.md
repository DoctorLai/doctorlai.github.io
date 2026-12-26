---
slug: teaching-kids-day-417-how-to-draw-a-spiral-shape-using-python-and-turtle-graphics
title: "How to Draw a Spiral Shape using Python and Turtle Graphics?"
description: "A small change to the length of each turtle step turns a square into a spiral."
date: 2022-03-01
updated: 2026-12-26
tags: [Teaching Kids Programming, Turtle graphics, Spirals, Loops, Python]
lesson:
  day: 417
  titleZh: "画个 Spiral (海龟作图, LOGO语言)"
  seconds: 289
  youtube: "658XlzYnSSQ"
  bilibili: https://www.bilibili.com/video/BV1hP4y1c7i2/
  xigua: https://www.ixigua.com/7070258451858850311
  helloacm: https://helloacm.com/teaching-kids-programming-how-to-draw-a-spiral-shape-using-python-and-turtle-graphics/
  practice: https://leetcode.com/problems/spiral-matrix/
  related: [406, 414, 420]
---

A small change to the length of each turtle step turns a square into a spiral.

Try lengths 5, 5, 10, 10, 15 and 15 with a right-angle turn after each move. Each pair of segments reaches a little farther than the previous pair.

Write the length as `5 * (step // 2 + 1)` for a zero-based step. How would the path change if the length grew after every turn?

Write down the lengths before drawing. If both members of a pair match, the turtle travels equally far along the two perpendicular directions in that pair.

```python
print([5 * (step // 2 + 1) for step in range(8)])  # [5, 5, 10, 10, 15, 15, 20, 20]
```

Moving around the outside of a matrix uses the same four headings. For an inward spiral the available distances shrink as edges are used up. A three-by-three grid should finish at the centre after nine visits.
