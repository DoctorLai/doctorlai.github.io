---
slug: teaching-kids-day-590-compute-average-of-an-array-excluding-max-and-min-math
title: "Compute Average of an Array Excluding Max and Min (Math)"
description: "How can we average the middle salaries without sorting them?"
date: 2023-05-01
updated: 2026-12-26
tags: [Teaching Kids Programming, Arrays, Arithmetic mean, Extrema, Linear scan]
lesson:
  day: 590
  titleZh: "计算不包括最大值和最小值的数组的平均值(数学)"
  seconds: 572
  youtube: "XZ231PTiIHI"
  bilibili: https://www.bilibili.com/video/BV1uM4y1b7J5/
  xigua: https://www.ixigua.com/7229785771534877240
  helloacm: https://helloacm.com/teaching-kids-programming-compute-average-of-an-array-excluding-max-and-min/
  leetcode: https://leetcode.com/problems/average-salary-excluding-the-minimum-and-maximum-salary/
  related: [14, 610]
---

How can we average the middle salaries without sorting them?

For `[4000, 3000, 1000, 2000]`, the sum is 10000. Remove the highest and lowest to leave 5000, then divide by two to get 2500.

A scan can track the total, minimum and maximum together. The denominator is the number of retained entries, not the original list length.

With three salaries there is only one survivor. That makes a convenient check on the denominator, since the average must equal the middle salary exactly.

```python
a = [4000, 3000, 1000, 2000]
print((sum(a) - min(a) - max(a)) / (len(a) - 2))  # 2500.0
```

Add the same amount to every salary. The highest and lowest positions stay the same, and the [average of the remaining salaries](/posts/teaching-kids-day-174-remove-one-number-to-make-target-average) must increase by that amount. This checks the divisor as well as the sum.
