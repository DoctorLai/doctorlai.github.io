---
slug: teaching-kids-day-322-greedy-algorithm-to-find-longest-increasing-subsequence-in-o-nlogn-via-binary-search
title: "Greedy Algorithm to Find Longest Increasing Subsequence in O(NLogN) via Binary Search"
description: "A smaller tail leaves more room to extend an increasing subsequence."
date: 2021-11-02
updated: 2026-12-26
tags: [Teaching Kids Programming, Binary search, Longest increasing subsequence, Greedy algorithms, Lower bound]
lesson:
  day: 322
  titleZh: "贪心二分查找算法找出数组中的最长递增子序列 O(NLogN)"
  seconds: 1075
  youtube: "fk4df6VH3wE"
  bilibili: https://www.bilibili.com/video/BV1XU4y1u7ha/
  xigua: https://www.ixigua.com/7026066894738162212
  helloacm: https://helloacm.com/teaching-kids-programming-greedy-algorithm-to-find-longest-increasing-subsequence-in-onlogn-via-binary-search/
  leetcode: https://leetcode.com/problems/longest-increasing-subsequence/
  related: [108, 382]
---

A smaller tail leaves more room to extend an increasing subsequence.

Process `[3, 5, 2, 4, 6]`. Store the smallest known tail for each length. The 2 replaces 3 and the 4 replaces 5, leaving room to append 6.

Use binary search for the first tail at least as large as the new value. The table gives the best length, but its final entries need not themselves form a [subsequence](/posts/teaching-kids-day-105-is-subsequence-algorithm-via-two-pointer).

The input `[2, 3, 4, 1]` shows the limitation of the tails table. The final 1 replaces the first tail after the longer subsequence has already been found.

```python
from bisect import bisect_left
tails = []
for value in [2, 3, 4, 1]:
    i = bisect_left(tails, value)
    tails[i:i + 1] = [value]
print(tails, len(tails))  # [1, 3, 4] 3
```

Repeated values expose a [subtle choice of boundary](/posts/teaching-kids-day-321-find-insertion-point-in-sorted-list-via-bisect-left-or-bisect-right). Replace the first tail **at least** as large as the new value. On `[2, 2, 2]` that keeps the length at one, as strict increase requires.
