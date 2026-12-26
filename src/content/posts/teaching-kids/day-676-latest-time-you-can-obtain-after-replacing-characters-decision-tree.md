---
slug: teaching-kids-day-676-latest-time-you-can-obtain-after-replacing-characters-decision-tree
title: "Latest Time You Can Obtain After Replacing Characters (Decision Tree)"
description: "The latest time on a clock numbered 00 through 11 is 11:59, not 23:59."
date: 2024-04-19
updated: 2026-12-26
tags: [Teaching Kids Programming, Greedy algorithms, Clock times, Decision trees, Wildcards]
lesson:
  day: 676
  titleZh: "替换字符后可以获得的最晚时间(决策树)"
  seconds: 858
  youtube: "zf7zHFLeFY0"
  bilibili: https://www.bilibili.com/video/BV1s142167Un/
  xigua: https://www.ixigua.com/7365905929944072715
  helloacm: https://helloacm.com/teaching-kids-programming-latest-time-you-can-obtain-after-replacing-characters-decision-tree/
  leetcode: https://leetcode.com/problems/latest-time-you-can-obtain-after-replacing-characters/
  related: [532]
---

The latest time on a clock numbered 00 through 11 is 11:59, not 23:59.

For `?9:?2`, the hours cannot start with 1 because 19 is outside the range. Use 0 there and 5 for the missing minute digit, giving 09:52.

A decision about the first hour digit can depend on the second. Check your rules by scanning all 720 times backwards until one fits.

This version searches from the latest minute backwards. It gives us a reference answer for testing a faster set of digit-by-digit rules.

```python
pattern = "?9:?2"
times = (f"{t // 60:02}:{t % 60:02}" for t in range(719, -1, -1))
def fits(t):
    return all(p == "?" or p == c for p, c in zip(pattern, t))


print(next(t for t in times if fits(t)))  # 09:52
```

For `1?:?9` the largest legal hour is 11 and the latest matching minute is 59. For `?8:?9`, the same minute works, but the hour must be 08 because 18 is outside the twelve-hour range.
