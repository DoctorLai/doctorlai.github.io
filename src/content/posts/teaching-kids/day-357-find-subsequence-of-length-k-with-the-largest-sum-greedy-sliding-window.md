---
slug: teaching-kids-day-357-find-subsequence-of-length-k-with-the-largest-sum-greedy-sliding-window
title: "Find Subsequence of Length K With the Largest Sum (Greedy, Sliding Window)"
description: "The k largest values determine a maximum sum, but sorting them may destroy the subsequence."
date: 2021-12-11
updated: 2026-12-26
tags: [Teaching Kids Programming, Greedy algorithms, Subsequences, Top K, Maximum sum]
lesson:
  day: 357
  titleZh: "长度为K的最大和子序列(贪心和滑动窗口算法)"
  seconds: 1221
  youtube: "pkaSvv43wSI"
  bilibili: https://www.bilibili.com/video/BV1nU4y1K7Bs/
  xigua: https://www.ixigua.com/7040545505041973790
  helloacm: https://helloacm.com/teaching-kids-programming-find-subsequence-of-length-k-with-the-largest-sum/
  leetcode: https://leetcode.com/problems/find-subsequence-of-length-k-with-the-largest-sum/
  related: [580, 492]
---

The k largest values determine a maximum sum, but sorting them may destroy the [subsequence](/posts/teaching-kids-day-105-is-subsequence-algorithm-via-two-pointer).

In `[3, 1, 5, 2, 4]`, the three winners are 5, 4 and 3. Their original positions put them in the order `[3, 5, 4]`.

Keep indices when selecting the winners and sort just those indices before reading the result. Check a tie at the cutoff.

Sort positions by their associated values to choose the winners. A second sort puts those positions back in their original order.

```python
a = [3, 1, 5, 2, 4]
positions = sorted(range(len(a)), key=a.__getitem__, reverse=True)[:3]
print([a[i] for i in sorted(positions)])  # [3, 5, 4]
```

When several values tie for the last place, take only as many as needed. From `[5, 2, 2, 1]` with `k = 2`, selecting every value at least 2 would give three entries instead of two.
