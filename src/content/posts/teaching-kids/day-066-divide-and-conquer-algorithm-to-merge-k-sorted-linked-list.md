---
slug: teaching-kids-day-66-divide-and-conquer-algorithm-to-merge-k-sorted-linked-list
title: "Divide and Conquer Algorithm to Merge K Sorted Linked List"
description: "Why merge sorted lists in pairs instead of adding them to one growing list?"
date: 2021-01-24
updated: 2026-12-26
tags: [Teaching Kids Programming, Linked lists, Divide and conquer, K-way merge, Sorted lists]
lesson:
  day: 66
  titleZh: "合并K个有序单向链表的分治算法"
  seconds: 683
  youtube: "ZDV1xg0xl5A"
  bilibili: https://www.bilibili.com/video/BV1h54y1p7pU/
  helloacm: https://helloacm.com/teaching-kids-programming-divide-and-conquer-algorithm-to-merge-k-sorted-linked-list/
  leetcode: https://leetcode.com/problems/merge-k-sorted-lists
  related: [57, 19, 659]
---

Why merge sorted lists in pairs instead of adding them to one growing list?

For four equally long lists, merge A with B and C with D. Each item participates in one merge that round and one more in the final round.

[Doubling the list count](/posts/teaching-kids-day-18-introduction-to-algorithmic-complexity) adds just one round. If a round has an odd number of lists, carry the unpaired one forward unchanged.

The merge steps only need the next item from each input. Python also offers a lazy multiway merge, so we can request just the first few winners.

```python
from heapq import merge
from itertools import islice
stream = merge([1, 7], [2, 4], [3, 6])
print(list(islice(stream, 4)))  # [1, 2, 3, 4]
```

If one list is empty, pass its partner through unchanged. With five nonempty lists, pairing produces three lists, then two, then one. No item takes part in more than three merges.
