---
slug: teaching-kids-day-42-introduction-to-heap-and-priority-queue
title: "Introduction to Heap and Priority Queue"
description: "A priority queue answers a smaller question than a fully sorted list."
date: 2020-12-30
updated: 2026-12-26
tags: [Teaching Kids Programming, Heaps, Priority queues, Binary heaps, Heap property]
lesson:
  day: 42
  titleZh: "数据结构之堆和优先队列"
  seconds: 1218
  youtube: "rAIPf_o9r3o"
  bilibili: https://www.bilibili.com/video/BV1Gt4y1r7kK/
  helloacm: https://helloacm.com/teaching-kids-programming-introduction-to-heap-and-priority-queue/
  practice: https://leetcode.com/problems/last-stone-weight/
  related: [43, 143, 259]
---

A priority queue answers a smaller question than a fully sorted list.

Put jobs with priorities 6, 2, 5 and 1 in a min-heap. The next job has priority 1. After removing it, repairing one path restores the rule that each parent is no larger than its children.

The next minimum is 2, even though the remaining array need not be sorted. Which comparisons can the heap avoid?

The heap only promises that its first item is minimal. Ask for the next value there rather than assuming the second slot was the [runner-up](/posts/teaching-kids-day-597-algorithms-to-find-two-smallest-numbers-buy-two-chocolates-heap-sorting-linear-scan).

```python
from heapq import heapify, heappop
jobs = [6, 2, 5, 1]
heapify(jobs)
first = heappop(jobs)
print(first, jobs[0])  # 1 2
```

The stone exercise needs the largest weight first. In a min-heap, store 9 as `-9` and 4 as `-4`. The smaller stored value represents the heavier stone, so negate it again after removal.
