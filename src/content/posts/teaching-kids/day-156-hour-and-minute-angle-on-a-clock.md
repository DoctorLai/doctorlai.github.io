---
slug: teaching-kids-day-156-hour-and-minute-angle-on-a-clock
title: "Hour and Minute Angle on a Clock"
description: "The hour hand keeps moving between the numbered marks."
date: 2021-04-24
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Clock angles, Geometry, Angular speed]
lesson:
  day: 156
  titleZh: "时针和分针的角度计算"
  seconds: 942
  youtube: "msqlE-UDYt0"
  bilibili: https://www.bilibili.com/video/BV1fh411U7VA/
  helloacm: https://helloacm.com/teaching-kids-programming-hour-and-minute-angle-on-a-clock/
  practice: https://leetcode.com/problems/angle-between-hands-of-a-clock/
  related: [532]
---

The hour hand keeps moving between the numbered marks.

At 3:30 the minute hand is at 180 degrees. The hour hand has moved halfway from 3 to 4, reaching 105 degrees. Their separation is 75 degrees, not 90.

Compute the absolute difference, then compare it with the rest of the circle. Try 11:05 to see why the [shorter arc](/posts/teaching-kids-day-504-distance-between-bus-stops-shortest-distance-in-simple-undirected-weighted-regular-graph) matters.

At 11:05 the hands are at 332.5 and 30 degrees. The direct difference is large because it crosses the zero mark the long way around.

```python
hour, minute = 11, 5
gap = abs(30 * hour + minute / 2 - 6 * minute)
print(min(gap, 360 - gap))  # 57.5
```

In one minute the long hand gains 6 degrees while the short hand gains half a degree. The gap changes by 5.5 degrees per minute until the hands meet or we switch which arc we measure.
