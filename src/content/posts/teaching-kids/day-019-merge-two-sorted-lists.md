---
slug: teaching-kids-day-19-merge-two-sorted-lists
title: "Merge Two Sorted Lists"
description: "Two sorted lists can be merged without searching for insertion points."
date: 2020-12-09
updated: 2026-12-26
tags: [Teaching Kids Programming, Linked lists, Merging, Two pointers, Sorted lists]
lesson:
  day: 19
  titleZh: "合并两个有序的数列"
  seconds: 940
  youtube: "0SaOITbfbrw"
  bilibili: https://www.bilibili.com/video/BV1t64y1f7Gd/
  helloacm: https://helloacm.com/teaching-kids-programming-merging-two-sorted-list/
  leetcode: https://leetcode.com/problems/merge-two-sorted-lists
  related: [66, 21]
---

Two sorted lists can be merged without searching for [insertion points](/posts/teaching-kids-day-196-insertion-index-in-sorted-list-bisect-right).

Compare the heads of `1 → 4` and `2 → 3`. Append 1, then 2, then 3. The second list is empty, so attach the rest of the first list in one step.

A [dummy head](/posts/teaching-kids-day-48-algorithms-to-remove-nodes-from-a-linked-list) removes the special case for the first link. If the two heads tie, choosing the left one first preserves their relative order across lists.

Try merging two cards labelled 4, one red and one blue. Writing down the colours as well as the values makes it possible to check stability, which a list of plain numbers would hide.

With lists of lengths three and five, at most seven head comparisons are needed. Each comparison finishes one node, and once only one node remains it has no rival.
