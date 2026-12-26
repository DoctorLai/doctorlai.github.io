---
slug: teaching-kids-day-587-minimum-amount-of-time-to-fill-cups-greedy-simulation-algorithm-and-math
title: "Minimum Amount of Time to Fill Cups (Greedy Simulation Algorithm and Math)"
description: "How many seconds are needed when two different kinds of cups can be filled together?"
date: 2023-04-22
updated: 2026-12-26
tags: [Teaching Kids Programming, Greedy algorithms, Scheduling, Simulation, Lower bound]
lesson:
  day: 587
  titleZh: "填满杯子的最短时间(贪心模拟算法和数学)"
  seconds: 1237
  youtube: "2bDQGo4EB5c"
  bilibili: https://www.bilibili.com/video/BV1YM411G7YP/
  xigua: https://www.ixigua.com/7226791063120413224
  helloacm: https://helloacm.com/teaching-kids-programming-minimum-amount-of-time-to-fill-cups-greedy-simulation-algorithm-and-math/
  leetcode: https://leetcode.com/problems/minimum-amount-of-time-to-fill-cups/
  related: [566, 42]
---

How many seconds are needed when two different kinds of cups can be filled together?

For demands `[5, 2, 1]`, eight cups require at least four seconds, but the five identical cups force at least five. Pair the largest remaining demands until just one kind is left.

Compare the largest pile with half the total rounded up. For `[3, 3, 3]` it is the total, not the largest pile, that sets the limit.

A useful check is to compare a single dominant demand with three balanced ones. Adding one before integer division rounds an odd total up to the next whole second.

```python
def time_needed(cups):
    return max(max(cups), (sum(cups) + 1) // 2)


print(time_needed([5, 2, 1]), time_needed([3, 3, 3]))  # 5 5
```

A schedule for demands `[5, 2, 1]` pairs the first type twice with the second and once with the third. Two single fills finish the job in five seconds, meeting the lower bound.
