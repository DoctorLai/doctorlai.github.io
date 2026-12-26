---
slug: teaching-kids-day-100-climbing-the-stairs-using-dynamic-programming-algorithm
title: "Climbing the Stairs using Dynamic Programming Algorithm"
description: "How many different climbs finish on step four?"
date: 2021-02-27
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Climbing stairs, Fibonacci numbers, Recurrence relations]
lesson:
  day: 100
  titleZh: "动态规划算法来计算爬楼梯的方法数"
  seconds: 843
  youtube: "KUWh5Ce3ELw"
  bilibili: https://www.bilibili.com/video/BV1MX4y1V7kD/
  helloacm: https://helloacm.com/teaching-kids-programming-climbing-the-stairs-using-dynamic-programming-algorithm/
  practice: https://leetcode.com/problems/climbing-stairs/
  related: [3, 98, 99]
---

How many different climbs finish on step four?

A final one-step move comes from step three; a final two-step move comes from step two. These [cases cannot overlap](/posts/teaching-kids-day-588-sum-the-multiples-in-a-range-using-venn-diagram-math-and-bruteforce-algorithm). The counts are 3 and 2, making 5 climbs.

Give step zero one way to be reached: the empty climb. That makes a single jump from the ground count correctly in the recurrence.

Label each climb by its last move and count the two groups separately. The same addition can be performed with only a pair of running totals.

```python
previous, current = 1, 1
for step in range(2, 5):
    previous, current = current, previous + current
print(current)  # 5
```

With moves of one or two steps, the five climbs to step four are `1111`, `112`, `121`, `211` and `22`. Three use exactly one double step because it can be placed in three different positions.
