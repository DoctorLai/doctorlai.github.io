---
slug: teaching-kids-day-9-3-different-approaches-to-solve-two-sum-problem
title: "3 Different Approaches to Solve Two-Sum Problem"
description: "Two Sum asks for two different positions, even if their values are equal."
date: 2020-11-29
tags: [Teaching Kids Programming, Hash tables]
lesson:
  day: 9
  titleZh: "使用三种算法来解决Two-Sum问题"
  seconds: 1151
  youtube: "p4flj6A8BaI"
  bilibili: https://www.bilibili.com/video/BV12V411a7xm/
  helloacm: https://helloacm.com/teaching-kids-programming-3-different-approaches-to-solve-two-sum-problem/
  practice: https://leetcode.com/problems/two-sum/
---

Two Sum asks for two different positions, even if their values are equal.

For `[3, 3, 7]` and target 6, trying every pair works. Sorting also lets two pointers close in on the answer, provided we keep the original indices.

With a dictionary, look for `6 - x` before storing `x`. The second 3 finds the first one. Reversing those two operations could pair an element with itself.

A useful test is to give the function only one 3. It must not find a pair until the second copy arrives.

```python
def pair(nums, target):
    seen = {}
    for i, x in enumerate(nums):
        if target - x in seen:
            return seen[target - x], i
        seen[x] = i
    return None


print(pair([3], 6), pair([3, 3], 6))  # None (0, 1)
```
