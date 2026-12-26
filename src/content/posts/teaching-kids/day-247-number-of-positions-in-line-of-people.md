---
slug: teaching-kids-day-247-number-of-positions-in-line-of-people
title: "Number of Positions in Line of People"
description: "How much can we learn about a position from counts in front and behind?"
date: 2021-07-24
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Position counting, Intervals, Inequalities]
lesson:
  day: 247
  titleZh: "计算队列中满足两条件的可能位置数"
  seconds: 804
  youtube: "11iBMvgKhrg"
  bilibili: https://www.bilibili.com/video/BV1dy4y1j77W/
  helloacm: https://helloacm.com/teaching-kids-programming-line-of-people/
  practice: https://leetcode.com/problems/queue-reconstruction-by-height/
  related: [215]
---

How much can we learn about a position from counts in front and behind?

In a line of eight, at least three people ahead means position 4 or later. At most two people behind means position 6 or later. Both conditions hold at positions 6, 7 and 8.

Using one-based positions, take the [larger lower bound](/posts/teaching-kids-day-36-compute-the-intersection-of-the-intervals) and count up to the line length. Check the case where the bounds leave just one option.

For position `p` there are `p - 1` people ahead and `n - p` behind. Listing valid positions first gives us a simple check on the formula.

```python
n, ahead, behind = 8, 3, 2
print([p for p in range(1, n + 1) if p - 1 >= ahead and n - p <= behind])  # [6, 7, 8]
```

The queue reconstruction exercise changes what counts as a person ahead. A shorter person in front of me takes up a position but does not increase my count of people at least as tall as I am.
