---
slug: teaching-kids-day-305-kadanes-algorithm-to-compute-maximum-subarray-sum-math
title: "Kadane's Algorithm to Compute Maximum Subarray Sum (Math)"
description: "A running sum is useful only while it helps the next element."
date: 2021-10-14
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Kadane's algorithm, Maximum subarray, Running totals]
lesson:
  day: 305
  titleZh: "Kadane (卡蛋)算法计算最大子数组之和 (数学)"
  seconds: 1039
  youtube: "_uw5OQ22wP0"
  bilibili: https://www.bilibili.com/video/BV1Zf4y1u7Sv/
  xigua: https://www.ixigua.com/7019043922731074084
  helloacm: https://helloacm.com/teaching-kids-programming-max-subarray-sum-by-kadanes-algorithm/
  leetcode: https://leetcode.com/problems/maximum-subarray/
  related: [140, 441, 307]
---

A running sum is useful only while it helps the next element.

With `[-2, 3, -1, 4, -7]`, the best sums ending at successive positions are -2, 3, 2, 6 and -1. The greatest of those is 6, contributed by `[3, -1, 4]`.

Kadane's update compares starting over with extending the previous best. Keep the global maximum separate from the last running value.

The best interval may finish before the last element. Printing both answers helps catch a version that mistakenly returns only the last [running sum](/posts/teaching-kids-day-155-implement-the-accumulate-function-in-python).

```python
a = [-2, 3, -1, 4, -7]
end = best = a[0]
for x in a[1:]:
    end = max(x, end + x)
    best = max(best, end)
print(end, best)  # -1 6
```

For each new value, compare starting a fresh interval with extending the previous one. Every interval ending here belongs to one of those two groups, so we never need to list all its starting positions.
