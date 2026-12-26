---
slug: teaching-kids-day-533-determine-if-two-events-have-conflict-intersections-of-two-intervals
title: "Determine if Two Events Have Conflict (Intersections of Two Intervals)"
description: "Does a meeting ending at exactly the next meeting's start count as a conflict?"
date: 2022-10-30
updated: 2026-12-26
tags: [Teaching Kids Programming, Arrays, Intervals, Overlap detection, Scheduling]
lesson:
  day: 533
  titleZh: "判断两个事件是否有冲突(两个区间是否有交集)"
  seconds: 883
  youtube: "Rsgd9Tqwk3E"
  bilibili: https://www.bilibili.com/video/BV1yD4y1473k/
  xigua: https://www.ixigua.com/7161146293039923716
  helloacm: https://helloacm.com/teaching-kids-programming-determine-if-two-events-have-conflict-intersections-of-two-intervals/
  leetcode: https://leetcode.com/problems/determine-if-two-events-have-conflict/description/
  related: [469, 36]
---

Does a meeting ending at exactly the next meeting's start count as a conflict?

Here [endpoints are inclusive](/posts/teaching-kids-day-524-count-days-spent-together-intersection-of-two-intervals-plus-line-sweep-algorithm), so `10:00–11:00` and `11:00–12:00` overlap. Compare the later start with the earlier end. A conflict exists when the former is no later than the latter.

Zero-padded times in the same day can be compared as strings. Try the test again with the second meeting starting at 11:01.

A one-minute shift is enough to turn a conflict into a gap. The endpoints must use the same zero-padded format for the string comparison to work.

```python
def overlap(a, b):
    return max(a[0], b[0]) <= min(a[1], b[1])


first = ("10:00", "11:00")
second = ("11:00", "12:00")
print(overlap(first, second), overlap(first, ("11:01", "12:00")))  # True False
```

Looking only for an endpoint of the first event inside the second can miss a conflict. The interval `09:00–13:00` contains `10:00–11:00`, yet neither outer endpoint falls inside the shorter event.
