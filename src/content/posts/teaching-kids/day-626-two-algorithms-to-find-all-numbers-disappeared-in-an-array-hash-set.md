---
slug: teaching-kids-day-626-two-algorithms-to-find-all-numbers-disappeared-in-an-array-hash-set
title: "Two Algorithms to Find All Numbers Disappeared in an Array (Hash Set)"
description: "Finding missing numbers becomes a set difference when we know the complete range."
date: 2023-08-30
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Missing numbers, Arrays, Set difference]
lesson:
  day: 626
  titleZh: "查找数组中所有消失数字的两种算法(哈希集)"
  seconds: 789
  youtube: "FSpjhf8p6xk"
  bilibili: https://www.bilibili.com/video/BV1Bu411w7Ue/
  xigua: https://www.ixigua.com/7276928118315549223
  helloacm: https://helloacm.com/teaching-kids-programming-two-algorithms-to-find-all-numbers-disappeared-in-an-array/
  leetcode: https://leetcode.com/problems/find-all-numbers-disappeared-in-an-array/
  related: [432, 440, 88]
---

Finding missing numbers becomes a set difference when we know the complete range.

For `[4, 3, 2, 2]` the allowed values are 1 through 4. The observed set contains 2, 3 and 4, leaving 1 absent.

Either remove observed numbers from a set of all candidates or build a [seen set](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) and scan the expected range. The latter naturally reports missing values in increasing order.

The original length determines the candidate range even when the set has fewer entries. Using the length of the set would miss missing numbers at the high end.

```python
nums = [2, 2, 3, 3]
expected = set(range(1, len(nums) + 1))
print(sorted(expected - set(nums)))  # [1, 4]
```

The number of missing values also equals the number of extra copies beyond the first sightings. If a length-six array has just four distinct legal values, we should report exactly two missing numbers.
