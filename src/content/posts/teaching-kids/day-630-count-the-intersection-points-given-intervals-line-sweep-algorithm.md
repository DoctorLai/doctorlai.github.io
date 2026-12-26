---
slug: teaching-kids-day-630-count-the-intersection-points-given-intervals-line-sweep-algorithm
title: "Count the Intersection Points Given Intervals (Line Sweep Algorithm)"
description: "How many integer positions are covered by at least one parked car?"
date: 2023-09-15
updated: 2026-12-26
tags: [Teaching Kids Programming, Prefix sums, Line sweep, Intervals, Covered points]
lesson:
  day: 630
  titleZh: "数线段间隔的交点数(线扫描算法)"
  seconds: 1073
  youtube: "HsYiXKRLVAw"
  bilibili: https://www.bilibili.com/video/BV1xC4y1Z7dw/
  xigua: https://www.ixigua.com/7282095139479093796
  helloacm: https://helloacm.com/teaching-kids-programming-count-the-intersection-points-given-intervals-line-sweep-algorithm/
  leetcode: https://leetcode.com/problems/points-that-intersect-with-cars/
  related: [282, 524]
---

How many integer positions are covered by at least one parked car?

For inclusive intervals `[1, 4]` and `[3, 6]`, mark starts at 1 and 3 and removals at 5 and 7. The [running coverage](/posts/teaching-kids-day-155-implement-the-accumulate-function-in-python) is positive at six positions, although the individual lengths add to eight.

Count positions with positive coverage rather than adding the coverage itself. This handles any number of overlaps.

For small coordinates a [set](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) can verify the sweep. Expanding an interval into every integer is easy to read, but it becomes expensive when the gap between the endpoints is large.

```python
covered = set()
for start, end in [(1, 4), (3, 6)]:
    covered.update(range(start, end + 1))
print(len(covered))  # 6
```

Adding a second copy of an interval increases the coverage counts but leaves the number of covered points unchanged. This is a useful check that the final sum counts positions with positive coverage.
