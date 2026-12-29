---
slug: teaching-kids-day-314-estimating-the-performance-speedup-gain-using-amdahls-law-parallel-computing
title: "Estimating the Performance Speedup (Gain) using Amdahl's Law (Parallel Computing)"
description: "Why can four processors fail to make a task four times faster?"
date: 2021-10-24
updated: 2026-12-28
tags: [Teaching Kids Programming, Maths, Amdahl's law, Parallel computing, Speedup]
lesson:
  day: 314
  titleZh: "通过 阿姆达尔定律 Amdahl's Law 估计理论并行最大加速 (并行计算)"
  seconds: 709
  youtube: "guugMlwXd_o"
  bilibili: https://www.bilibili.com/video/BV1LP4y1L7zd/
  xigua: https://www.ixigua.com/7022733662164615710
  helloacm: https://helloacm.com/teaching-kids-programming-estimating-the-performance-speedup-gain-using-amdahls-law/
  practice: https://leetcode.com/problems/minimum-time-to-complete-trips/
  related: [18]
---

Why can four processors fail to make a task four times faster?

Suppose 20 seconds of a 100-second job must run in sequence. Even if the other 80 seconds split perfectly among four workers, the job takes `20 + 80/4 = 40` seconds. The speedup is 2.5.

Let the number of workers grow without bound. Amdahl's law leaves the 20-second part untouched, setting a ceiling of fivefold speedup. Compare that with the practice problem's independent bus trips.

The first few workers make a much bigger difference than later ones. Doubling from four to eight saves ten seconds, whereas doubling from eight to sixteen saves only five.

```python
workers = [1, 2, 4, 8, 16]
print([20 + 80 / p for p in workers])  # [100.0, 60.0, 40.0, 30.0, 25.0]
```

Even with enough workers to finish the parallel part instantly, the original 20 seconds of sequential work would remain. Dividing 100 by 20 gives a speedup ceiling of five for this job.

Slow memory can hold workers up too. On simple sums over a very long array, a GPU can spend [nearly all its time waiting for data](/posts/2026/introduction-to-amd-rocm#why-is-the-gpu-waiting).
