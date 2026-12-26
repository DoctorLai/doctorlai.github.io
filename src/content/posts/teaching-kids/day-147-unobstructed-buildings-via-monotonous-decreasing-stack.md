---
slug: teaching-kids-day-147-unobstructed-buildings-via-monotonous-decreasing-stack
title: "Unobstructed Buildings via Monotonous Decreasing Stack"
description: "A building loses its sea view as soon as a taller or equally tall building appears to its right."
date: 2021-04-15
updated: 2026-12-26
tags: [Teaching Kids Programming, Stacks and queues, Monotonic stack, Visibility, Arrays]
lesson:
  day: 147
  titleZh: "单调递减堆栈计算未阻碍建筑物"
  seconds: 1767
  youtube: "6c8AtNrKjro"
  bilibili: https://www.bilibili.com/video/BV1QK411w7Ag/
  helloacm: https://helloacm.com/teaching-kids-programming-unobstructed-buildings-algorithm-via-monotonous-decreasing-stack/
  practice: https://leetcode.com/problems/buildings-with-an-ocean-view/
  related: [709, 436]
---

A building loses its sea view as soon as a taller or equally tall building appears to its right.

Scan heights `[4, 2, 3, 1]` from left to right. When 3 arrives it blocks 2 but leaves 4. The surviving indices are 0, 2 and 3.

Keep a decreasing stack of candidates. Each building enters once and leaves at most once, even if one tall building removes many others.

Try two buildings of equal height. The one nearer the ocean blocks the other, so the popping condition must include equality.

```python
heights = [4, 2, 3, 3, 1]
visible = []
for i, h in enumerate(heights):
    while visible and heights[visible[-1]] <= h:
        visible.pop()
    visible.append(i)
print(visible)  # [0, 3, 4]
```

Each building [enters the stack once](/posts/teaching-kids-day-4-reversing-a-list-using-stack). Even if a single tall building removes ten others, none of those ten can be removed again. Across the whole street there are at most as many pops as pushes.
