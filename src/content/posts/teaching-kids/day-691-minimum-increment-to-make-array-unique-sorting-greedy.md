---
slug: teaching-kids-day-691-minimum-increment-to-make-array-unique-sorting-greedy
title: "Minimum Increment to Make Array Unique (Sorting/Greedy)"
description: "How little can we increase a sorted list to make all its entries different?"
date: 2024-06-14
updated: 2026-12-26
tags: [Teaching Kids Programming, Greedy algorithms, Sorting, Distinct integers, Minimum increments]
lesson:
  day: 691
  titleZh: "使数组变成唯一最小增量的次数(排序/贪心算法)"
  seconds: 1021
  youtube: "4ZAr6Y3iFb8"
  bilibili: https://www.bilibili.com/video/BV1kqpDeFEpt/
  xigua: https://www.ixigua.com/7404952420117119514
  weibo: https://weibo.com/1858482220/OsVkV4arr
  helloacm: https://helloacm.com/teaching-kids-programming-minimum-increment-to-make-array-unique-sorting-greedy/
  leetcode: https://leetcode.com/problems/minimum-increment-to-make-array-unique/
  related: [669, 326]
---

How little can we increase a sorted list to make all its entries different?

Start with `[1, 1, 2, 2]`. Keep 1, raise the next 1 to 2, then place the remaining entries at 3 and 4. The increases total `0 + 1 + 1 + 2 = 4`.

Choose the smallest value above the previous assignment that is no smaller than the original. Larger choices only make later placements harder.

Keep the next available position, and charge only the distance an item actually moves. A gap between input values can absorb the earlier increases.

```python
a = sorted([1, 1, 2, 2])
next_free = a[0]
cost = 0
for x in a:
    placed = max(x, next_free)
    cost += placed - x
    next_free = placed + 1
print(cost)  # 4
```

Three copies of 4 need three distinct destinations. The least expensive are 4, 5 and 6, costing `0 + 1 + 2 = 3`. Making the first copy larger would only push the later copies farther along.
