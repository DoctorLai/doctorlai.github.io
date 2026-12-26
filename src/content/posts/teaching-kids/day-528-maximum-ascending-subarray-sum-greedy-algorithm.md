---
slug: teaching-kids-day-528-maximum-ascending-subarray-sum-greedy-algorithm
title: "Maximum Ascending Subarray Sum (Greedy Algorithm)"
description: "A strictly ascending subarray has to restart at a tie or a fall."
date: 2022-10-11
updated: 2026-12-26
tags: [Teaching Kids Programming, Arrays, Ascending subarrays, Greedy algorithms, Running totals]
lesson:
  day: 528
  titleZh: "最大升序子数组和(贪心算法)"
  seconds: 1569
  youtube: "X1_0oaCWUwk"
  bilibili: https://www.bilibili.com/video/BV1Ce4y1q7Q8/
  xigua: https://www.ixigua.com/7154900506538672673
  helloacm: https://helloacm.com/teaching-kids-programming-maximum-ascending-subarray-sum-greedy-algorithm/
  leetcode: https://leetcode.com/problems/maximum-ascending-subarray-sum/
  related: [140, 305, 441]
---

A strictly ascending subarray has to restart at a tie or a fall.

For `[2, 5, 5, 8, 9]`, the first run totals 7. The second 5 starts a new run worth 22. Combining both runs would violate strict increase.

With positive entries, extending an increasing run always improves its sum. A version allowing negative entries would have to consider starting fresh even on a rise.

The comparison is between consecutive input values, not between the new value and the [running sum](/posts/teaching-kids-day-155-implement-the-accumulate-function-in-python). The sum may be much larger than a perfectly good next step.

```python
a = [2, 5, 5, 8, 9]
current = best = a[0]
for i in range(1, len(a)):
    current = current + a[i] if a[i] > a[i - 1] else a[i]
    best = max(best, current)
print(best)  # 22
```

The positive-input rule matters. Extending a rising run of positive numbers always increases its sum. If negative numbers were allowed, the ascending run `[-5, 1, 2]` would be worse than its suffix `[1, 2]`.
