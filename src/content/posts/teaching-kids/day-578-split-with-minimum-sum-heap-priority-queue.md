---
slug: teaching-kids-day-578-split-with-minimum-sum-heap-priority-queue
title: "Split With Minimum Sum (Heap, Priority Queue)"
description: "Can a priority queue supply the next digit for a minimum-sum split?"
date: 2023-03-20
updated: 2026-12-26
tags: [Teaching Kids Programming, Heaps, Priority queues, Decimal digits, Minimum sum]
lesson:
  day: 578
  titleZh: "整数最小总和拆分算法(堆, 优先队列)"
  seconds: 642
  youtube: "cE6mKeJU5XA"
  bilibili: https://www.bilibili.com/video/BV1Dv4y157P1/
  xigua: https://www.ixigua.com/7214474445400834597
  helloacm: https://helloacm.com/teaching-kids-programming-split-with-minimum-sum-heap-priority-queue/
  leetcode: https://leetcode.com/problems/split-with-minimum-sum/
  related: [577, 576, 42]
---

Can a priority queue supply the next digit for a minimum-sum split?

Put the digits 6, 1, 8 and 2 in a min-heap. Removing them in order gives 1, 2, 6 and 8. Alternate destinations to obtain 16 and 28.

Appending a digit is `value * 10 + digit`. Compare the heap's repeated removals with a [ten-entry frequency table](/posts/teaching-kids-day-350-counting-sort-algorithm-in-python) for a very long input.

Each heap removal gives the smallest digit still available. Taking pairs makes the alternation visible, but remember that the last pair might contain only one digit.

```python
from heapq import heapify, heappop
heap = [6, 1, 8, 2]
heapify(heap)
nums = [0, 0]
for i in range(len(heap)):
    nums[i % 2] = 10 * nums[i % 2] + heappop(heap)
print(nums, sum(nums))  # [16, 28] 44
```

Add a 9 to the example. The first number grows from 16 to 169 and the other stays at 28. This time the very first digit removed from the heap occupies the hundreds place.
