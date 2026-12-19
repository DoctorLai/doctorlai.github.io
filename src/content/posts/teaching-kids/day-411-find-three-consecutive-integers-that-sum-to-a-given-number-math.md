---
slug: teaching-kids-day-411-find-three-consecutive-integers-that-sum-to-a-given-number-math
title: "Find Three Consecutive Integers That Sum to a Given Number (Math)"
description: "Three consecutive integers have an especially convenient average."
date: 2022-02-19
tags: [Teaching Kids Programming, Maths]
lesson:
  day: 411
  titleZh: "找出和为给定数字的三个连续整数(数学)"
  seconds: 387
  youtube: "YFbPzqqa7Zk"
  bilibili: https://www.bilibili.com/video/BV15i4y1274g/
  xigua: https://www.ixigua.com/7066520152761860621
  helloacm: https://helloacm.com/teaching-kids-programming-find-three-consecutive-integers-that-sum-to-a-given-number/
  leetcode: https://leetcode.com/problems/find-three-consecutive-integers-that-sum-to-a-given-number/
---

Three consecutive integers have an especially convenient average.

Call the middle number `m`. Its neighbours are `m - 1` and `m + 1`, so their total together is exactly `3m`. For 33 the answer is 10, 11 and 12.

A total of 34 cannot work because the middle value would not be an integer. Try zero and a negative multiple of three too.

Python's `divmod` gives the middle value and tells us whether the division was exact. The same calculation works for negative multiples of three.

```python
def triple(total):
    middle, remainder = divmod(total, 3)
    return [] if remainder else [middle - 1, middle, middle + 1]


print(triple(34), triple(0), triple(-6))  # [] [-1, 0, 1] [-3, -2, -1]
```
