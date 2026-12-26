---
slug: teaching-kids-day-220-algorithms-to-check-if-a-linked-list-is-palindrome
title: "Algorithms to Check if a Linked List is Palindrome"
description: "How can we compare the ends of a singly linked list when there are no backward links?"
date: 2021-06-27
updated: 2026-12-26
tags: [Teaching Kids Programming, Linked lists, Palindromes, Fast and slow pointers, List reversal]
lesson:
  day: 220
  titleZh: "4种算法判断回文单向链表"
  seconds: 2554
  youtube: "lo5E3NXZwFs"
  bilibili: https://www.bilibili.com/video/BV1Wh411Y7U2/
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-check-if-a-linked-list-is-palindrome/
  leetcode: https://leetcode.com/problems/palindrome-linked-list/
  related: [40, 47, 8]
---

How can we compare the ends of a [singly linked list](/posts/teaching-kids-day-39-the-linked-list-data-structure) when there are no backward links?

Find the middle with two speeds, reverse the second half and walk the two halves together. For `1 → 2 → 3 → 2 → 1`, the central 3 does not need a partner.

After comparing, reverse the half again if the caller expects the [original list to remain intact](/posts/teaching-kids-day-429-pass-by-values-references-or-object-references-in-python).

Before restoring the second half, save the result of the comparison. Returning immediately on a mismatch can leave the caller with a broken list precisely on the inputs where the answer is false.

A list of two nodes has no spare middle value. Reversing its second half leaves a single node to compare with the head. Try both `4 → 4` and `4 → 5` to check where the comparison stops.
