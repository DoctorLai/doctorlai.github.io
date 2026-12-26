---
slug: teaching-kids-day-124-three-sum-algorithm
title: "Three Sum Algorithm"
description: "Fixing one member of a triple turns Three Sum into a pair search."
date: 2021-03-23
updated: 2026-12-26
tags: [Teaching Kids Programming, Two pointers, Three Sum, Sorting, Pair sums]
lesson:
  day: 124
  titleZh: "数组三和算法"
  seconds: 756
  youtube: "nC_6Gk-xSNo"
  bilibili: https://www.bilibili.com/video/BV1ii4y1P7FC/
  helloacm: https://helloacm.com/teaching-kids-programming-three-sum-algorithm/
  practice: https://leetcode.com/problems/3sum/
  related: [123, 165, 164]
---

Fixing one member of a triple turns Three Sum into a pair search.

Sort `[-1, 0, 1, 2, -1, -4]`. With the first -1 fixed, the [remaining pair](/posts/teaching-kids-day-119-two-sum-algorithm) must add to 1. Both `(-1, 2)` and `(0, 1)` work.

Move past repeated values after a match. Skipping an equal starting value also prevents discovering the same triple a second time.

For six values there are only twenty [choices of three positions](/posts/teaching-kids-day-519-three-algorithms-to-compute-the-combination-number-recursion-dynamic-programming-math). This slower reference calculation is useful for checking whether the faster version handles repeated values correctly.

```python
from itertools import combinations
a = [-1, 0, 1, 2, -1, -4]
triples = {tuple(sorted(t)) for t in combinations(a, 3) if sum(t) == 0}
print(sorted(triples))  # [(-1, -1, 2), (-1, 0, 1)]
```

Three positions and three values are different ways to count. With four zeroes there are four choices of positions but only one value triple, `[0, 0, 0]`. Skip repeated choices when reporting values.
