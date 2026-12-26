---
slug: teaching-kids-day-39-the-linked-list-data-structure
title: "The Linked List Data Structure"
description: "A linked list records the order of its items in the links themselves."
date: 2020-12-28
updated: 2026-12-26
tags: [Teaching Kids Programming, Linked lists, Nodes, Pointers, Insertion]
lesson:
  day: 39
  titleZh: "数据结构之单向链表"
  seconds: 784
  youtube: "Y_kgUaOC6no"
  bilibili: https://www.bilibili.com/video/BV17i4y1w7iK/
  helloacm: https://helloacm.com/teaching-kids-programming-linked-list-data-structure/
  practice: https://leetcode.com/problems/design-linked-list/
  related: [345, 47, 48]
---

A linked list records the order of its items in the links themselves.

To insert B between A and C, first point B at C. Only then replace A's link with a link to B. Reversing those steps without saving C can lose the rest of the list.

Draw the links after each assignment. What needs to change if B becomes the new head instead?

To put B first, point it at the old head and then let the head refer to B. This works even for an empty list, where the old head is simply `None`.

Finding a place to insert and changing the links have [different costs](/posts/teaching-kids-day-18-introduction-to-algorithmic-complexity). With a pointer to A, inserting after it takes two link assignments. Finding the hundredth node from the head first takes 99 steps.
