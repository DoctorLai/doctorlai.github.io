---
slug: teaching-kids-day-524-count-days-spent-together-intersection-of-two-intervals-plus-line-sweep-algorithm
title: "Count Days Spent Together (Intersection of Two Intervals + Line Sweep Algorithm)"
description: "How do we count shared days when both endpoints are included?"
date: 2022-09-28
updated: 2026-12-26
tags: [Teaching Kids Programming, Prefix sums, Interval intersection, Line sweep, Calendar dates]
lesson:
  day: 524
  titleZh: "计算一起度过的天数(两个区间的交集+线扫描算法)"
  seconds: 2962
  youtube: "g5Ql1nHiQb4"
  bilibili: https://www.bilibili.com/video/BV1re4y1B7SZ/
  xigua: https://www.ixigua.com/7149833449384346145
  helloacm: https://helloacm.com/teaching-kids-programming-count-days-spent-together-intersection-of-two-intervals-line-sweep-algorithm/
  leetcode: https://leetcode.com/problems/count-days-spent-together/
  related: [36, 533, 367]
---

How do we count shared days when both endpoints are included?

One person visits from 10 to 14 May and another from 13 to 17 May. The later arrival is the 13th and the earlier departure is the 14th, so the [overlap lasts two days](/posts/teaching-kids-day-193-interval-overlaps-via-two-pointer-algorithm).

Convert dates to day numbers, then take `max(0, end - start + 1)`. A single shared date should count as one.

Python's date subtraction measures the gap between the two endpoints. We add one because we are counting calendar days, including the first one.

```python
from datetime import date
start = max(date(2026, 5, 10), date(2026, 5, 13))
end = min(date(2026, 5, 14), date(2026, 5, 17))
print(max(0, (end - start).days + 1))  # 2
```

A month boundary is a good test of the conversion. From 31 January through 2 February there are three calendar dates. Subtracting just the printed day numbers would give a negative gap.
