---
slug: teaching-kids-day-57-sorting-a-linked-list-using-merge-sort-divide-and-conquer
title: "Sorting a Linked List using Merge Sort (Divide and Conquer)"
description: "Merge sort suits a linked list because merging only needs the two front nodes."
date: 2021-01-15
updated: 2026-12-26
tags: [Teaching Kids Programming, Linked lists, Merge sort, Divide and conquer, Recursion]
lesson:
  day: 57
  titleZh: "对一个单向链表进行归并排序的算法"
  seconds: 1441
  youtube: "hR65T_Zv3oA"
  bilibili: https://www.bilibili.com/video/BV1wT4y1K7Wk/
  helloacm: https://helloacm.com/teaching-kids-programming-sorting-a-linked-list-using-merge-sort-divide-and-conquer/
  practice: https://leetcode.com/problems/sort-list/
  related: [21, 66]
---

Merge sort suits a linked list because merging only needs the two front nodes.

Use [slow and fast pointers](/posts/teaching-kids-day-40-fast-and-slow-pointer-to-obtain-the-middle-of-the-linked-list) to cut `4 → 1 → 3 → 2` into two halves. Break the link between them, sort each half and weave `1 → 4` together with `2 → 3`.

On a two-node list check that both pieces really get shorter. Forgetting the cut can send the original list back into recursion.

[Merging](/posts/teaching-kids-day-19-merge-two-sorted-lists) can reuse the nodes rather than allocate a second list of values. The recursive version still needs space for the pending splits, so it isn't quite a constant-space sort.

We can also start with runs of one node and merge adjacent runs in passes of size 1, 2, 4 and so on. That gives the same sorted list without a stack of recursive calls.
