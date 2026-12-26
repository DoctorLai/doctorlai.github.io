---
slug: teaching-kids-day-677-count-alternating-subarrays-dynamic-programming-algorithms
title: "Count Alternating Subarrays (Dynamic Programming Algorithms)"
description: "How many alternating subarrays end at the current position?"
date: 2024-04-21
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Alternating subarrays, Counting, Recurrence relations]
lesson:
  day: 677
  titleZh: "数交替子数组(自底向上动态规划算法)"
  seconds: 1203
  youtube: "81e3vRDQV-o"
  bilibili: https://www.bilibili.com/video/BV13f421m7Qw/
  xigua: https://www.ixigua.com/7368049934031684147
  helloacm: https://helloacm.com/teaching-kids-programming-count-alternating-subarrays-dynamic-programming-algorithms/
  leetcode: https://leetcode.com/problems/count-alternating-subarrays/
  related: [514, 339]
---

How many alternating subarrays end at the current position?

For `[0, 1, 0, 0]`, the counts are 1, 2, 3 and 1. A different next bit extends every alternating suffix and adds its own singleton. A repeated bit leaves only that singleton.

Sum the four counts to obtain seven. Every subarray is counted exactly once because it has a unique final position.

Count the suffixes ending here rather than keeping every subarray. A tie with the previous bit [forces a restart at one](/posts/teaching-kids-day-528-maximum-ascending-subarray-sum-greedy-algorithm), not zero, because the current bit alone is valid.

```python
a = [0, 1, 0, 0]
run = total = 0
for i, bit in enumerate(a):
    run = run + 1 if i and bit != a[i - 1] else 1
    total += run
print(total)  # 7
```

A fully alternating run of length four contributes [`1 + 2 + 3 + 4 = 10`](/posts/teaching-kids-day-17-math-induction-tool-sum-of-integers-and-sum-of-squares) subarrays. With four identical bits only the four singletons survive. These are the largest and smallest counts for that length.
