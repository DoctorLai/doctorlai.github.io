---
slug: teaching-kids-day-143-using-heap-priority-queue-to-generate-nth-ugly-number
title: "Using Heap (Priority Queue) to Generate Nth Ugly Number"
description: "Repeated multiplication produces ugly numbers in the wrong order and often more than once."
date: 2021-04-11
updated: 2026-12-26
tags: [Teaching Kids Programming, Heaps, Ugly numbers, Priority queues, Duplicate removal]
lesson:
  day: 143
  titleZh: "生成第N个丑数的堆算法"
  seconds: 1578
  youtube: "DHWgxr5V9SM"
  bilibili: https://www.bilibili.com/video/BV1Mv41177tm/
  helloacm: https://helloacm.com/teaching-kids-programming-using-heap-priority-queue-to-generate-nth-ugly-number/
  leetcode: https://leetcode.com/problems/ugly-number-ii/
  related: [90, 42]
---

Repeated multiplication produces ugly numbers in the wrong order and often more than once.

Start a min-heap with 1. Remove the least value and offer its products with 2, 3 and 5. After processing 2 and 3, both paths propose 6.

Record values when inserting them so that 6 occupies only one position. The first six removals should be 1, 2, 3, 4, 5 and 6.

Six and ten are useful tests because each has two different parents in the heap search. A heap orders the entries but does nothing to [prevent duplicates](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph), so the set and heap serve separate purposes.

We can exclude duplicates without a set by keeping [three sorted streams](/posts/teaching-kids-day-66-divide-and-conquer-algorithm-to-merge-k-sorted-linked-list) of multiples. When 6 is at the front of both the twos and the threes, output it once and advance both streams.
