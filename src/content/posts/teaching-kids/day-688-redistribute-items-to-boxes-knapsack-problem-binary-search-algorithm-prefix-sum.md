---
slug: teaching-kids-day-688-redistribute-items-to-boxes-knapsack-problem-binary-search-algorithm-prefix-sum
title: "Redistribute Items to Boxes (Knapsack Problem, Binary Search Algorithm, Prefix Sum)"
description: "How many of the largest boxes are needed to hold a given total?"
date: 2024-05-31
updated: 2026-12-26
tags: [Teaching Kids Programming, Prefix sums, Binary search, Capacity constraints, Sorting]
lesson:
  day: 688
  titleZh: "将物品重新分配到箱子中(背包问题/二分搜索算法/前缀和)"
  seconds: 927
  youtube: "fcfnQcMohUE"
  bilibili: https://www.bilibili.com/video/BV16i421h7sS/
  xigua: https://www.ixigua.com/7392974813184950835
  weibo: https://weibo.com/1858482220/OoarilN4Z
  helloacm: https://helloacm.com/teaching-kids-programming-redistribute-items-to-boxes-knapsack-problem-binary-search-algorithm/
  leetcode: https://leetcode.com/problems/apple-redistribution-into-boxes/
  related: [678]
---

How many of the largest boxes are needed to hold a given total?

For capacities 7, 4, 3 and 1 in descending order, the prefix capacities are 7, 11, 14 and 15. A load of 12 first fits at index 2, which means three boxes.

The [prefix totals](/posts/teaching-kids-day-38-prefix-sum-algorithm-to-compute-the-interval-sums) never decrease. A lower-bound search is especially useful when many different loads share the same available boxes.

Putting a zero at the front of the cumulative totals makes the [insertion position](/posts/teaching-kids-day-196-insertion-index-in-sorted-list-bisect-right) equal to the number of boxes. A load that fills a prefix exactly must not be charged for an extra box.

```python
from bisect import bisect_left
from itertools import accumulate
capacity = list(accumulate([7, 4, 3, 1], initial=0))
print([bisect_left(capacity, load) for load in (0, 11, 12)])  # [0, 2, 3]
```

For one shipment we can stop adding capacities as soon as the load fits. The prefix table earns its space when the same boxes are considered for several different loads. Each new load then needs only a boundary search.
