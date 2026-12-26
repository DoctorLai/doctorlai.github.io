---
slug: teaching-kids-day-190-k-numbers-greater-than-or-equal-to-k
title: "K Numbers Greater Than or Equal to K"
description: "The number of elements above a threshold can equal the threshold itself."
date: 2021-05-28
updated: 2026-12-26
tags: [Teaching Kids Programming, Binary search, Arrays, Threshold counting, Monotonicity]
lesson:
  day: 190
  titleZh: "二分查找确定大于或等于K的K个数"
  seconds: 1694
  youtube: "AFigcWSibLs"
  bilibili: https://www.bilibili.com/video/BV1Co4y117tD/
  helloacm: https://helloacm.com/teaching-kids-programming-k-numbers-greater-than-or-equal-to-k-using-binary-search/
  practice: https://leetcode.com/problems/special-array-with-x-elements-greater-than-or-equal-x/
  related: [58, 491]
---

The number of elements above a threshold can equal the threshold itself.

For `[0, 4, 3, 0, 4]`, exactly three values are at least 3. Raising the threshold can never increase the count, so once the count falls below the threshold there is no larger solution.

Try `[1, 1]`: the count jumps past equality. A search still needs to check its final candidate.

Try each possible count first, before [optimising the search](/posts/teaching-kids-day-2-from-linear-search-to-binary-search-algorithm). This small reference version shows the point where the two columns agree.

```python
a = [0, 4, 3, 0, 4]
counts = [sum(x >= k for x in a) for k in range(len(a) + 1)]
print(counts)  # [5, 3, 3, 3, 2, 0]
```

If the count equals `k`, trying `k + 1` asks for one more qualifying value while tightening the test. The count cannot rise, so there can be at most one solution.
