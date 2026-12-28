---
slug: teaching-kids-day-294-max-fence-area-via-bruteforce-or-parabola-quadratic-equation
title: "Max Fence Area via Bruteforce or Parabola Quadratic Equation"
description: "How much area can 32 units of fence enclose if a wall supplies the fourth side?"
date: 2021-09-28
updated: 2026-12-28
tags: [Teaching Kids Programming, Geometry, Area optimization, Quadratic functions, Brute force]
lesson:
  day: 294
  titleZh: "通过蛮力算法或抛物线二次方程计算最大围栏面积"
  seconds: 1588
  youtube: "-8D3R5B-4Qk"
  bilibili: https://www.bilibili.com/video/BV1Gg411F7vP/
  helloacm: https://helloacm.com/teaching-kids-programming-compute-the-max-fence-area-via-bruteforce-algorithm-or-parabola-quadratic-equation/
  practice: https://leetcode.com/problems/container-with-most-water/
  related: [453, 296]
---

How much area can 32 units of fence enclose if a wall supplies the fourth side?

Let each perpendicular side be `x`. The third side is `32 - 2x`, so the area is `x(32 - 2x)`. Completing the square gives `128 - 2(x - 8)²`.

The maximum occurs at 8, leaving a third side of 16. Check the neighbouring integer widths to see how quickly the area falls.

The two neighbours of the best width give matching areas. This symmetry is visible directly in the squared term of the formula.

```python
print([(x, x * (32 - 2 * x)) for x in (7, 8, 9)])  # [(7, 126), (8, 128), (9, 126)]
```

If we widen the enclosure by one unit on both sides, the back fence loses two units. A width of 7 leaves 18 across, giving 126 square units. At 8 by 16 the area reaches 128.
