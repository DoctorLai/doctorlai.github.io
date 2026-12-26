---
slug: teaching-kids-day-282-line-sweeping-to-compute-the-most-frequent-number-in-intervals
title: "Line Sweeping to Compute the Most Frequent Number in Intervals"
description: "A sweep can count overlapping integer intervals without visiting every integer."
date: 2021-09-11
updated: 2026-12-26
tags: [Teaching Kids Programming, Prefix sums, Line sweep, Intervals, Difference arrays]
lesson:
  day: 282
  titleZh: "通过Line Sweeping算法查找线段区间中出现最频的整数"
  seconds: 1047
  youtube: "sDlLQ_GaPWA"
  bilibili: https://www.bilibili.com/video/BV11q4y1N7HG/
  helloacm: https://helloacm.com/teaching-kids-programming-line-sweeping-algorithm-to-compute-the-most-frequent-number-in-intervals/
  practice: https://leetcode.com/problems/points-that-intersect-with-cars/
  related: [630, 469, 692]
---

A sweep can count overlapping integer intervals without visiting every integer.

For `[2, 5]` and `[4, 7]`, add one at 2 and 4, then subtract one at 6 and 8. The [running count](/posts/teaching-kids-day-155-implement-the-accumulate-function-in-python) first reaches two at 4.

Place the subtraction after the inclusive endpoint. Process changes at the same coordinate together and update only on a strict improvement to keep the smallest winning coordinate.

Try an interval [ending where the next one begins](/posts/teaching-kids-day-533-determine-if-two-events-have-conflict-intersections-of-two-intervals). Both intervals cover that coordinate, so the overlap must be counted before the first interval is removed.

```python
from collections import Counter
changes = Counter()
for start, end in [(2, 5), (4, 7)]:
    changes[start] += 1
    changes[end + 1] -= 1
active = best = 0
for x in sorted(changes):
    active += changes[x]
    if active > best:
        best, position = active, x
print(position, best)  # 4 2
```

The same sweep answers the parking question by measuring stretches with a positive count. From 4 up to but excluding 6, two cars cover the same two integer positions. Those positions contribute two, not four.
