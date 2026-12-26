---
slug: teaching-kids-day-140-maximum-subarray-sum-by-dynamic-programming-and-greedy-algorithm-math
title: "Maximum Subarray Sum by Dynamic Programming and Greedy Algorithm (Math)"
description: "A negative running prefix can only hurt the next subarray."
date: 2021-04-08
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Maximum subarray, Kadane's algorithm, Greedy algorithms]
lesson:
  day: 140
  titleZh: "求最大子数组和的三种算法(暴力、贪心和动态规划 aka Kadane's卡蛋算法)"
  seconds: 1214
  youtube: "HEhIpuavb_Q"
  bilibili: https://www.bilibili.com/video/BV1Fy4y147oD/
  helloacm: https://helloacm.com/teaching-kids-programming-maximum-subarray-by-dynamic-programming-algorithm/
  leetcode: https://leetcode.com/problems/maximum-subarray/
  related: [305, 441, 528]
---

A negative running prefix can only hurt the next subarray.

In `[4, -7, 5, 2, -1]`, the best sum ending at the second item is -3. Starting fresh at 5 beats carrying that debt forward. The next item brings the best sum to 7.

Track both the best ending here and the best anywhere. Test `[-4, -2]` without allowing an empty subarray.

Here is the restart decision in one line inside the loop. Initialising both sums with the first element also covers a one-element input.

```python
nums = [4, -7, 5, 2, -1]
ending = best = nums[0]
for x in nums[1:]:
    ending = max(x, ending + x)
    best = max(best, ending)
print(best)  # 7
```

Test an array made entirely of negative entries, such as `[-8, -2, -5]`. The best nonempty subarray contains only `-2`. Returning zero would quietly allow an empty choice.
