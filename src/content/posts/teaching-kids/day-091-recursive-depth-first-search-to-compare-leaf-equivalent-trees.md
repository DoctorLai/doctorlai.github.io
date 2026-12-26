---
slug: teaching-kids-day-91-recursive-depth-first-search-to-compare-leaf-equivalent-trees
title: "Recursive Depth First Search to Compare Leaf Equivalent Trees"
description: "Two very different trees can tell the same story at their leaves."
date: 2021-02-18
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Leaf sequences, Depth-first search, Recursion]
lesson:
  day: 91
  titleZh: "递归深度优先算法判断两二叉树是否有相同叶子序列"
  seconds: 681
  youtube: "OFuqkYr1RYY"
  bilibili: https://www.bilibili.com/video/BV1Lr4y1A7Np/
  helloacm: https://helloacm.com/teaching-kids-programming-recursive-depth-first-search-algorithm-to-compare-leaf-equivalent-trees/
  practice: https://leetcode.com/problems/leaf-similar-trees/
  related: [166, 438]
---

Two very different trees can tell the same story at their leaves.

Traverse left before right and record only nodes with no children. A tree with leaves 2, 5 and 8 can match a differently shaped tree as long as those three values arrive in that order.

Try [yielding leaves one at a time](/posts/teaching-kids-day-60-re-implement-the-enumerate-in-python-using-yield-in-a-generator). After matching the last pair, check that neither traversal has an extra leaf.

A plain [`zip`](/posts/teaching-kids-day-59-re-implement-the-zip-and-zip-longest-function-in-python) stops with the shorter stream. That can hide an extra leaf at the end of the other tree, so test unequal-length walks as well as different values.

```python
from itertools import zip_longest
a, b = [2, 5], [2, 5, 8]
print(all(x == y for x, y in zip_longest(a, b, fillvalue=object())))  # False
```

Two trees can have leaves with the same values in different orders. The sequences `[2, 5, 2]` and `[2, 2, 5]` even have matching frequencies. The second visit is enough to tell them apart.
