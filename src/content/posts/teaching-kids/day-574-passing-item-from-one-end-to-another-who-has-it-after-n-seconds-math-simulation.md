---
slug: teaching-kids-day-574-passing-item-from-one-end-to-another-who-has-it-after-n-seconds-math-simulation
title: "Passing Item From One End to Another (Who Has It After N Seconds: Math/Simulation)"
description: "Passing an object down a line and back creates a repeating pattern."
date: 2023-03-05
updated: 2026-12-26
tags: [Teaching Kids Programming, Simulation, Periodic motion, Modular arithmetic, Direction changes]
lesson:
  day: 574
  titleZh: "将物品从一端传递到另一端(N秒后在谁手上: 数学+仿真算法)"
  seconds: 832
  youtube: "bYcSjQvpK_c"
  bilibili: https://www.bilibili.com/video/BV1E54y1K7xb/
  xigua: https://www.ixigua.com/7210141542609224252
  helloacm: https://helloacm.com/teaching-kids-programming-passing-item-from-one-end-to-another-who-has-it-after-n-seconds/
  leetcode: https://leetcode.com/problems/pass-the-pillow/
  related: [645, 504]
---

Passing an object down a line and back creates a repeating pattern.

For four people, the holders at times zero through six are `1, 2, 3, 4, 3, 2, 1`. Each round trip takes six seconds because neither endpoint needs a pause.

[Reduce a large time modulo](/posts/teaching-kids-day-458-index-into-an-infinite-string-find-substring) `2(n - 1)`. In the second half of the period, count backwards from the far end.

The distance from person one grows and then shrinks at the same rate. Taking the [smaller distance around the cycle](/posts/teaching-kids-day-156-hour-and-minute-angle-on-a-clock) handles both directions for a line of at least two people.

```python
def holder(n, seconds):
    period = 2 * (n - 1)
    t = seconds % period
    return 1 + min(t, period - t)


print([holder(4, t) for t in range(7)])  # [1, 2, 3, 4, 3, 2, 1]
```

After 100 seconds with four people, sixteen complete trips account for 96 seconds. The next three seconds take the object to person 4, and the last one brings it back to person 3.
