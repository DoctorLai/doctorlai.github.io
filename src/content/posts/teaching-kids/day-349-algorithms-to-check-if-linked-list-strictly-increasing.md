---
slug: teaching-kids-day-349-algorithms-to-check-if-linked-list-strictly-increasing
title: "Algorithms to Check if Linked List Strictly Increasing"
description: "One neighbouring pair can disprove strict ordering in a linked list."
date: 2021-12-04
updated: 2026-12-26
tags: [Teaching Kids Programming, Linked lists, Strict ordering, Adjacent comparisons, List traversal]
lesson:
  day: 349
  titleZh: "检查链表是否严格递增有序的算法"
  seconds: 750
  youtube: "4pq413H6aaE"
  bilibili: https://www.bilibili.com/video/BV1gg411P7CJ/
  xigua: https://www.ixigua.com/7037894174867194398
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-check-if-linked-list-strictly-increasing/
  practice: https://leetcode.com/problems/remove-duplicates-from-sorted-list/
  related: [68, 659]
---

One neighbouring pair can disprove strict ordering in a linked list.

Move along `1 → 3 → 3 → 8`. The equal threes fail the test even though the values never decrease. Stop as soon as the current value is at least the next one.

A one-node list has no offending pair. There is no need to copy all the values or sort them again.

If we want to explain a failed check, return the position of the first bad pair as well. For `1 → 3 → 3 → 8`, the failure starts at position 1 when counting from zero.

For a sorted list, [removing adjacent duplicates](/posts/teaching-kids-day-326-remove-duplicates-from-sorted-array-via-two-pointer-algorithm) makes the remaining values strictly increasing. Without the sorting guarantee, `3 → 1 → 3` has no equal neighbours yet still fails the increasing-order test.
