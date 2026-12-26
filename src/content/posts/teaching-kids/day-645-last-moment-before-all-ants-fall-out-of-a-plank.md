---
slug: teaching-kids-day-645-last-moment-before-all-ants-fall-out-of-a-plank
title: "Last Moment Before All Ants Fall Out of a Plank"
description: "When two identical ants meet and reverse, what changes if we ignore their names?"
date: 2023-11-05
updated: 2026-12-26
tags: [Teaching Kids Programming, Simulation, Collisions, Invariants, Travel time]
lesson:
  day: 645
  titleZh: "计算所有蚂蚁从木板上掉下来之前的最后一刻"
  seconds: 1052
  youtube: "-U094NSXuVU"
  bilibili: https://www.bilibili.com/video/BV1AC4y1P722/
  xigua: https://www.ixigua.com/7303927123444662795
  helloacm: https://helloacm.com/teaching-kids-programming-last-moment-before-all-ants-fall-out-of-a-plank/
  leetcode: https://leetcode.com/problems/last-moment-before-all-ants-fall-out-of-a-plank/
  related: [574]
---

When two identical ants meet and reverse, what changes if we ignore their names?

Imagine the ants walking straight through each other while exchanging labels. The occupied positions at every time stay the same. We need only the final departure time, so the labels do not matter.

On a plank of length 10, an ant at 3 heading left needs three seconds, and one at 2 heading right needs eight. The later time wins.

A left-moving ant has its current position left to travel. A right-moving one has the plank length minus its position. Only the largest of those distances determines when the plank is empty.

```python
length = 10
left, right = [3], [2]
distances = left + [length - x for x in right]
print(max(distances))  # 8
```

The passing-through picture works for the time when the plank becomes empty. If we ask **which named ant** falls last, we must keep track of the label exchanges too.
