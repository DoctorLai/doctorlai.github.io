---
slug: teaching-kids-day-174-remove-one-number-to-make-target-average
title: "Remove One Number to Make Target Average"
description: "Which single value would have to disappear to leave a chosen average?"
date: 2021-05-12
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Arithmetic mean, Target sums, Element removal]
lesson:
  day: 174
  titleZh: "去除1个数字凑成平均"
  seconds: 922
  youtube: "fZ32--_ULXY"
  bilibili: https://www.bilibili.com/video/BV1ff4y1a7Np/
  helloacm: https://helloacm.com/teaching-kids-programming-remove-one-number-to-make-average/
  practice: https://leetcode.com/problems/minimum-average-difference/
  related: [14, 590]
---

Which single value would have to disappear to leave a chosen average?

The list `[2, 4, 8, 10]` sums to 24. To average 6 across the three survivors we need a total of 18. The missing value must be 6, which is not present.

Replace the last two numbers by 6 and 12. The total stays the same, but now removing 6 leaves exactly the average we wanted.

The target gives us just one possible value to remove. [Checking membership in the original list](/posts/teaching-kids-day-565-the-find-function-algorithm-for-a-list-tuple-in-python-find-vs-index) is enough; there is no need to build and average a new list for every possible deletion.

```python
nums = [2, 4, 6, 12]
target = 6
needed = sum(nums) - target * (len(nums) - 1)
print(needed, needed in nums)  # 6 True
```

Suppose five scores total 42 and we want the remaining four to average 9. They must total 36, so only a score of 6 can work. Two sixes give two possible positions but the same removed value.
