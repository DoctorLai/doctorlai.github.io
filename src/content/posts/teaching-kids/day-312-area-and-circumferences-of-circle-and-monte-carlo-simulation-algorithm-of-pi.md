---
slug: teaching-kids-day-312-area-and-circumferences-of-circle-and-monte-carlo-simulation-algorithm-of-pi
title: "Area and Circumferences of Circle and Monte Carlo Simulation Algorithm of PI"
description: "A square and a circle give us a way to estimate pi by counting dots."
date: 2021-10-22
updated: 2026-12-26
tags: [Teaching Kids Programming, Probability, Monte Carlo simulation, Pi, Random sampling]
lesson:
  day: 312
  titleZh: "圆的面积和周长和蒙特卡罗估计圆周率算法的简介"
  seconds: 1587
  youtube: "JHRVAyfJg6w"
  bilibili: https://www.bilibili.com/video/BV1Eh411n7zu/
  xigua: https://www.ixigua.com/7022178069741830686
  helloacm: https://helloacm.com/teaching-kids-programming-area-and-circumferences-of-circle-and-monte-carlo-simulation-algorithm-of-pi/
  practice: https://leetcode.com/problems/generate-random-point-in-a-circle/
  related: [665]
---

A square and a circle give us a way to estimate pi by counting dots.

Sample points uniformly in a unit square. The points with [`x² + y² ≤ 1`](/posts/teaching-kids-day-50-pythagorean-theorem-and-algorithm-to-find-pythagorean-numbers) lie inside a quarter circle whose area is `π/4`. If 785 of 1,000 points land inside, the estimate is 3.14.

Repeat with a fresh sample. Why should two estimates from the same number of points differ?

Each point supplies one yes-or-no result. For our small sample we can estimate pi by dividing the number of points inside by all the points, including those outside.

```python
inside, total = 785, 1000
print(4 * inside / total)  # 3.14
```

We can reuse the inside test to sample a whole disc. Pick a point uniformly in the surrounding square and keep it only if it falls inside the circle. Equal areas inside the circle then have equal chances of being chosen.
