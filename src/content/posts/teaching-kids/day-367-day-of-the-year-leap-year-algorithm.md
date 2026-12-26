---
slug: teaching-kids-day-367-day-of-the-year-leap-year-algorithm
title: "Day of the Year (Leap Year Algorithm)"
description: "Why can the same calendar date have different day numbers in different years?"
date: 2021-12-21
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Calendars, Leap years, Day of year]
lesson:
  day: 367
  titleZh: "一年中的第几天(闰年算法)"
  seconds: 695
  youtube: "owb9IbB4ARo"
  bilibili: https://www.bilibili.com/video/BV1Qi4y197VL/
  xigua: https://www.ixigua.com/7044201950069391903
  helloacm: https://helloacm.com/teaching-kids-programming-day-of-the-year-leap-year-algorithm/
  leetcode: https://leetcode.com/problems/day-of-the-year/
  related: [524]
---

Why can the same calendar date have different day numbers in different years?

March 1 is day 60 in an ordinary year and 61 in a leap year. Add the lengths of the completed months, then the day within the current month.

The Gregorian rule accepts years divisible by four except centuries not divisible by 400. Compare 1900, 2000 and 2024.

A century is a particularly good test because the simpler “divisible by four” rule gives the wrong answer in 1900. Python's calendar arithmetic provides a reference result.

```python
from datetime import date
print([date(y, 3, 1).timetuple().tm_yday for y in (1900, 2000, 2024)])  # [60, 61, 61]
```

Compare 28 February and 1 March in 1900 and 2000. In both years 28 February is day 59. The next March begins on day 60 in 1900 but day 61 in 2000.
