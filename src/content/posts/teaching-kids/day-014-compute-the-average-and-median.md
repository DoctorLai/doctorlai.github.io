---
slug: teaching-kids-day-14-compute-the-average-and-median
title: "Compute the Average and Median"
description: "One unusually large value can pull the mean far away from the median."
date: 2020-12-04
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Statistics, Arithmetic mean, Median]
lesson:
  day: 14
  titleZh: "求平均数和中位数"
  seconds: 643
  youtube: "mqKoDE5eUx8"
  bilibili: https://www.bilibili.com/video/BV1Tz4y1C7ii/
  helloacm: https://helloacm.com/teaching-kids-programming-compute-the-average-and-median/
  practice: https://leetcode.com/problems/find-median-from-data-stream/
  related: [174, 590]
---

One unusually large value can pull the mean far away from the median.

For `[2, 3, 4, 5, 86]` the sum is 100 and the mean is 20, yet four observations are below 20. The middle observation is 4.

Replace 86 with 186. How far does each statistic move? With an even number of observations, remember to average the two middle values after sorting.

Replacing 86 with 186 adds 100 to the total, so the mean rises by 20. The same observation still sits in the middle of the sorted list.

```python
from statistics import mean, median
values = [2, 3, 4, 5, 186]
print(mean(values), median(values))  # 40 4
```

Suppose the next value arrives after we have thrown away the list. A [running sum](/posts/teaching-kids-day-155-implement-the-accumulate-function-in-python) and a count still give the new mean. For the median we need to know [how the new value fits](/posts/teaching-kids-day-196-insertion-index-in-sorted-list-bisect-right) among the old ones.
