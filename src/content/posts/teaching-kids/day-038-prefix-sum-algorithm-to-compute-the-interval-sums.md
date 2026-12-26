---
slug: teaching-kids-day-38-prefix-sum-algorithm-to-compute-the-interval-sums
title: "Prefix Sum Algorithm to Compute the Interval Sums"
description: "How can we answer many range-sum questions after one pass?"
date: 2020-12-27
updated: 2026-12-26
tags: [Teaching Kids Programming, Prefix sums, Range sum queries, Arrays, Preprocessing]
lesson:
  day: 38
  titleZh: "前缀求线段区间和算法 Prefix Sum"
  seconds: 1144
  youtube: "jWk6b6rx5xg"
  bilibili: https://www.bilibili.com/video/BV19a4y1J7RJ/
  helloacm: https://helloacm.com/teaching-kids-programming-prefix-sum-algorithm-to-compute-the-interval-sums/
  leetcode: https://leetcode.com/problems/running-sum-of-1d-array/
  related: [155, 265, 277]
---

How can we answer many range-sum questions after one pass?

For `[4, 2, 7, 1]` write the running totals with an initial zero: `[0, 4, 6, 13, 14]`. To add the items at indices 1 through 2, subtract `prefix[1]` from `prefix[3]`.

The answer is 9. The initial zero means a range starting at index 0 needs no special case.

The extra zero makes the prefix indices line up with Python's half-open slices. The two calculations below cover exactly the same items.

```python
from itertools import accumulate
nums = [4, 2, 7, 1]
prefix = list(accumulate(nums, initial=0))
print(prefix[3] - prefix[1], sum(nums[1:3]))  # 9 9
```

Suppose we [add 5 to one entry](/posts/teaching-kids-day-703-range-sum-query-mutable-segment-tree-sqrt-decomposition-brute-force-prefix-sum). Every prefix ending after that entry grows by 5. In a range entirely to its right both endpoints grow equally, so the extra five cancels in the subtraction.
