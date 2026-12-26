---
slug: teaching-kids-day-218-number-of-changing-directions
title: "Number of Changing Directions"
description: "How many times does a walk turn from uphill to downhill or back again?"
date: 2021-06-25
updated: 2026-12-26
tags: [Teaching Kids Programming, Arrays, Turning points, Adjacent differences, Linear scan]
lesson:
  day: 218
  titleZh: "改变方向的数字"
  seconds: 911
  youtube: "qVfsFU8Qt5w"
  bilibili: https://www.bilibili.com/video/BV1UB4y1K7C8/
  helloacm: https://helloacm.com/teaching-kids-programming-number-of-changing-directions/
  practice: https://leetcode.com/problems/count-hills-and-valleys-in-an-array/
  related: [358, 679, 229]
---

How many times does a walk turn from uphill to downhill or back again?

For heights `[1, 4, 4, 2, 5]`, ignore the flat step. The nonzero slopes have signs positive, negative and positive, giving two changes.

Keep the last nonzero direction. A plateau should neither create a turn by itself nor erase the direction from which we arrived.

Differences tell us which way we moved. Dropping zero differences before comparing signs lets a [flat stretch](/posts/teaching-kids-day-68-algorithm-to-check-if-array-is-monotonic) sit inside one continuous climb.

```python
from itertools import pairwise
heights = [1, 4, 4, 2, 5]
up = [b > a for a, b in pairwise(heights) if a != b]
print(sum(a != b for a, b in pairwise(up)))  # 2
```

In `[2, 5, 5, 5, 1]` the plateau is one hill. The direction changes only once, from rising to falling. Treating each copy of 5 as a separate peak would count the same hill three times.
