---
slug: teaching-kids-day-533-determine-if-two-events-have-conflict-intersections-of-two-intervals
title: "Determine if Two Events Have Conflict (Intersections of Two Intervals)"
description: "Does a meeting ending at exactly the next meeting's start count as a conflict?"
date: 2022-10-30
tags: [Teaching Kids Programming, Arrays]
lesson:
  day: 533
  titleZh: "判断两个事件是否有冲突(两个区间是否有交集)"
  seconds: 883
  youtube: "Rsgd9Tqwk3E"
  bilibili: https://www.bilibili.com/video/BV1yD4y1473k/
  xigua: https://www.ixigua.com/7161146293039923716
  helloacm: https://helloacm.com/teaching-kids-programming-determine-if-two-events-have-conflict-intersections-of-two-intervals/
  leetcode: https://leetcode.com/problems/determine-if-two-events-have-conflict/description/
---

Does a meeting ending at exactly the next meeting's start count as a conflict?

Here endpoints are inclusive, so `10:00–11:00` and `11:00–12:00` overlap. Compare the later start with the earlier end. A conflict exists when the former is no later than the latter.

Zero-padded times in the same day can be compared as strings. Try the test again with the second meeting starting at 11:01.
