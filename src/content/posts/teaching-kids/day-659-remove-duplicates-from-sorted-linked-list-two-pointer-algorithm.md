---
slug: teaching-kids-day-659-remove-duplicates-from-sorted-linked-list-two-pointer-algorithm
title: "Remove Duplicates from Sorted Linked List (Two Pointer Algorithm)"
description: "Sorting makes equal values form a single run in a linked list."
date: 2024-01-14
updated: 2026-12-26
tags: [Teaching Kids Programming, Linked lists, Two pointers, Duplicate removal, Sorted lists]
lesson:
  day: 659
  titleZh: "排序链表中删除重复项(双指针算法)"
  seconds: 595
  youtube: "ev_CM3Onxm8"
  bilibili: https://www.bilibili.com/video/BV1Ji4y1s7HH/
  xigua: https://www.ixigua.com/7327630765897417250
  helloacm: https://helloacm.com/teaching-kids-programming-remove-duplicates-from-sorted-linked-list-two-pointer-algorithm/
  leetcode: https://leetcode.com/problems/remove-duplicates-from-sorted-list/
  related: [660, 326]
---

Sorting makes equal values form a single run in a linked list.

In `1 → 1 → 1 → 3 → 3`, keep a pointer to the first 1. Bypass equal successors without advancing that pointer. Advance only when a different value appears.

The final chain is `1 → 3`. Check a run at the tail, where bypassing a duplicate may leave no next node.

There is no need to know the [length of a run](/posts/teaching-kids-day-318-run-length-encoding-compression-algorithm) in advance. As long as the next node matches, bypass it. If the current node is already the tail, the absent successor is the stopping condition.

The sorted order is doing real work. In `1 → 3 → 1` the equal values never sit together, so comparing neighbours removes nothing. For that version we would need to remember earlier values or [sort first](/posts/teaching-kids-day-57-sorting-a-linked-list-using-merge-sort-divide-and-conquer).
