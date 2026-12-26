---
slug: teaching-kids-day-559-algorithms-to-find-minimum-common-value-of-two-sorted-arrays-binary-search-two-pointer-brute-force-hash-set-intersection
title: "Algorithms to Find Minimum Common Value of Two Sorted Arrays (Binary Search, Two Pointer, Brute Force, Hash Set Intersection)"
description: "Two sorted arrays let us stop at the first match."
date: 2023-01-22
updated: 2026-12-26
tags: [Teaching Kids Programming, Two pointers, Array intersection, Sorted arrays, Binary search]
lesson:
  day: 559
  titleZh: "查找两个排序数组的最小公共值的算法(双指针, 穷举, 哈希集合交集, 二分搜索)"
  seconds: 892
  youtube: "jOFq5bkzo78"
  bilibili: https://www.bilibili.com/video/BV1FM4y197bA/
  xigua: https://www.ixigua.com/7193114596884873731
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-find-minimum-common-value-of-two-sorted-arrays-binary-search-two-pointer/
  leetcode: https://leetcode.com/problems/minimum-common-value/
  related: [115, 457]
---

Two sorted arrays let us stop at the first match.

Compare `[1, 4, 6]` with `[2, 4, 5]`. The 1 cannot match a later value on the right, so skip it. Then skip 2. Both pointers now point to 4, the smallest common value.

If one array is tiny, try [binary searching](/posts/teaching-kids-day-2-from-linear-search-to-binary-search-algorithm) its elements in the longer one. Compare the number of comparisons with a full merge walk.

A [set intersection](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) makes a simple answer to check against the ordered scans. Use a default for the empty intersection rather than calling `min` on an empty collection.

```python
a, b = [1, 4, 6], [2, 4, 5]
print(min(set(a).intersection(b), default=-1))  # 4
```

When the current entries are 4 and 7, the 4 cannot match anything left in the second array. Advance the first pointer. The first equality is minimal because we discard only values that have no remaining partner.
