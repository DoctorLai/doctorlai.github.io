---
slug: teaching-kids-day-441-max-subarray-sum-by-kadanes-algorithm
title: "Max Subarray Sum by Kadane's Algorithm"
description: "How can Kadane's algorithm remember the winning subarray as well as its sum?"
date: 2022-04-07
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Kadane's algorithm, Maximum subarray, Index tracking]
lesson:
  day: 441
  titleZh: "Kadane (卡蛋)算法计算最大绝对值子列表"
  seconds: 1036
  youtube: "3xX7Xt6svHE"
  bilibili: https://www.bilibili.com/video/BV1fY4y1H7He/
  xigua: https://www.ixigua.com/7084169051123286535
  helloacm: https://helloacm.com/teaching-kids-programming-maximum-absolute-value-of-sublist-via-kadanes-algorithm/
  practice: https://leetcode.com/problems/maximum-subarray/
  related: [305, 140]
---

How can Kadane's algorithm remember the winning subarray as well as its sum?

In `[2, -5, 4, 3, -1]`, carrying -3 into 4 would be worse than restarting. Save index 2 as the new start. At the next position the [running sum](/posts/teaching-kids-day-155-implement-the-accumulate-function-in-python) reaches 7.

Copy the current start and end when the best improves. Later restarts must not overwrite the boundaries of an earlier winner.

What if two different subarrays have the same best sum? Updating the saved boundaries only on a strict improvement keeps the first winner encountered. Replacing on equality instead may report a later interval with the same total.

If the running sum is exactly zero, continuing and restarting give the same next sum. Continuing keeps the earlier start, while restarting gives a shorter interval. Choose the tie rule that suits the requested output.
