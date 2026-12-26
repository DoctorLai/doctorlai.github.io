---
slug: teaching-kids-day-360-find-partition-equal-subset-sum-bottom-up-dynamic-programming-algorithm
title: "Find Partition Equal Subset Sum (Bottom Up Dynamic Programming Algorithm)"
description: "Can a table of reachable sums show us an equal partition?"
date: 2021-12-14
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Subset sum, Equal partition, Tabulation]
lesson:
  day: 360
  titleZh: "数组分成和相等的两个子序列 (由底向上动态规划算法)"
  seconds: 1237
  youtube: "-4-8rT1R26o"
  bilibili: https://www.bilibili.com/video/BV1MZ4y1R747/
  xigua: https://www.ixigua.com/7041852797746151944
  helloacm: https://helloacm.com/teaching-kids-programming-find-partition-equal-subset-sum-bottom-up-dynamic-programming-algorithm/
  leetcode: https://leetcode.com/problems/partition-equal-subset-sum/
  related: [359, 373]
---

Can a table of reachable sums show us an equal partition?

For `[2, 3, 5]`, start with just zero reachable. Adding 2 creates 2. Adding 3 creates 3 and 5, so half of the total is already possible.

With one boolean array, process sums in descending order for each item. Going upwards could reuse the current item before the next round.

Here each new set is calculated from the preceding set before any values are added. That [snapshot](/posts/teaching-kids-day-435-cascading-algorithm-to-find-all-subsets) plays the same role as [traversing the boolean table backwards](/posts/teaching-kids-day-374-0-1-knapsack-space-optimised-dynamic-programming-algorithm).

```python
reachable = {0}
for x in [2, 3, 5]:
    reachable |= {s + x for s in reachable}
print(sorted(reachable))  # [0, 2, 3, 5, 7, 8, 10]
```

Try the single item 3 with a capacity of 6. An ascending scan could mark 3 and then immediately use that fresh mark to reach 6. That second step has spent the same item twice.
