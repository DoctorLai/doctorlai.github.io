---
slug: teaching-kids-day-566-algorithms-to-take-max-min-square-root-and-compute-sum-after-k-times-heap-sort-index
title: "Algorithms to Take Max/Min, Square Root, and Compute Sum after K times (Heap, Sort, Index)"
description: "Repeatedly changing the largest pile is a good reason to use a heap."
date: 2023-02-12
updated: 2026-12-26
tags: [Teaching Kids Programming, Heaps, Max-heaps, Integer square root, Priority queues]
lesson:
  day: 566
  titleZh: "获取数组最大值将其变成平方根K次后求和算法"
  seconds: 1120
  youtube: "YoWO5KTLBtg"
  bilibili: https://www.bilibili.com/video/BV1nY411v7gs/
  xigua: https://www.ixigua.com/7201244039369196072
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-take-max-min-from-numbers-array-and-push-square-root-back/
  leetcode: https://leetcode.com/problems/take-gifts-from-the-richest-pile/
  related: [42, 587]
---

Repeatedly changing the largest pile is a good reason to use a heap.

Start with `[25, 9, 4]`. Replacing the largest pile with its [integer square root](/posts/teaching-kids-day-49-binary-search-algorithm-to-compute-the-square-root) gives `[5, 9, 4]`. The next largest is 9, so after two steps the total is 12.

Remove and reinsert just one value each time. Compare this with sorting the whole collection again after every replacement.

Python's integer square root avoids rounding a floating-point approximation. This small version searches for the largest pile each time, making a useful reference for the heap version.

```python
from math import isqrt
piles = [25, 9, 4]
for _ in range(2):
    i = piles.index(max(piles))
    piles[i] = isqrt(piles[i])
print(piles, sum(piles))  # [5, 3, 4] 12
```

A heap needs to be repaired after every replacement. With piles 16 and 15 the first choice changes 16 to 4, so the next choice is 15. Keeping the same pile on top would shrink 4 again.
