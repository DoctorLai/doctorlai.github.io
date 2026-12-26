---
slug: teaching-kids-day-368-compute-minimum-absolute-difference-of-two-numbers-in-an-array
title: "Compute Minimum Absolute Difference of Two Numbers in an Array"
description: "The closest pair in a sorted list must be neighbours."
date: 2021-12-22
updated: 2026-12-26
tags: [Teaching Kids Programming, Sorting, Arrays, Minimum difference, Adjacent comparisons]
lesson:
  day: 368
  titleZh: "数组中两数最小差和最小差的数对"
  seconds: 710
  youtube: "DkGjMOe32CY"
  bilibili: https://www.bilibili.com/video/BV1u44y177Xz/
  xigua: https://www.ixigua.com/7044581917013836325
  helloacm: https://helloacm.com/teaching-kids-programming-compute-minimum-absolute-difference-of-two-numbers-in-an-array/
  leetcode: https://leetcode.com/problems/minimum-absolute-difference/
  related: [568, 289, 286]
---

The closest pair in a sorted list must be neighbours.

If a third value lies strictly between two numbers, one of the smaller gaps beats their full distance. Sort `[8, 1, 4, 5]` and the adjacent gaps become 3, 1 and 3.

Record a new list of pairs when the minimum shrinks and append on a tie. Try `[1, 3, 5]` to check both winners survive.

Once the numbers are sorted, [`pairwise`](/posts/teaching-kids-day-679-implement-the-pairwise-function-in-python-using-the-iterator-yield) supplies exactly the neighbouring pairs of interest. A second pass keeps all the ties without having to reset a list halfway through.

```python
from itertools import pairwise
a = sorted([5, 1, 3])
gap = min(y - x for x, y in pairwise(a))
print([(x, y) for x, y in pairwise(a) if y - x == gap])  # [(1, 3), (3, 5)]
```

For `[8, 2, 5, 11]`, every gap after sorting is 3. There are three winning pairs, including two that share 5. Recording a pair must not remove its second member from the next comparison.
