---
slug: teaching-kids-day-692-minimum-number-of-chairs-in-the-room-max-prefix-sum
title: "Minimum Number of Chairs in the Room (Max Prefix Sum)"
description: "How many chairs must be available if we know the order of entries and exits?"
date: 2024-06-16
updated: 2026-12-26
tags: [Teaching Kids Programming, Prefix sums, Running totals, Peak occupancy, Event counting]
lesson:
  day: 692
  titleZh: "房间内最少椅子数量(最大前缀总和)"
  seconds: 890
  youtube: "F-ot5tguwhU"
  bilibili: https://www.bilibili.com/video/BV1fmHveVEEi/
  xigua: https://www.ixigua.com/7409634300637512207
  weibo: https://weibo.com/1858482220/OuPOTBvDU
  helloacm: https://helloacm.com/teaching-kids-programming-minimum-number-of-chairs-in-the-room-prefix-sum/
  leetcode: https://leetcode.com/problems/minimum-number-of-chairs-in-a-waiting-room/
  related: [38, 155]
---

How many chairs must be available if we know the order of entries and exits?

For `EELELL`, the successive room counts are 1, 2, 1, 2, 1 and 0. Two chairs are enough even though three people entered over the whole period.

Add one for each entry, [subtract one for each exit](/posts/teaching-kids-day-282-line-sweeping-to-compute-the-most-frequent-number-in-intervals) and record the greatest prefix sum. The [final occupancy](/posts/teaching-kids-day-290-final-value-of-variable-after-performing-operations-reduce) answers a different question.

The current occupancy can go down, but the required chair count never does. Python's running totals let us check every point in the schedule.

```python
from itertools import accumulate
changes = (1 if event == "E" else -1 for event in "EELELL")
print(max(accumulate(changes, initial=0)))  # 2
```

The schedules `EELL` and `ELEL` have the same totals of arrivals and departures. The first needs two chairs and the second needs one. Only the highest running occupancy distinguishes them.
