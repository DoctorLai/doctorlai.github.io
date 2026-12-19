---
slug: teaching-kids-day-40-fast-and-slow-pointer-to-obtain-the-middle-of-the-linked-list
title: "Fast and Slow Pointer to Obtain the Middle of the Linked List"
description: "Two walkers moving at different speeds can find the middle in one pass."
date: 2020-12-29
tags: [Teaching Kids Programming, Linked lists]
lesson:
  day: 40
  titleZh: "快慢指针求单向链表中间的算法"
  seconds: 853
  youtube: "iyQ-uHCgH_I"
  bilibili: https://www.bilibili.com/video/BV1nX4y1T77z/
  helloacm: https://helloacm.com/teaching-kids-programming-fast-and-slow-pointer-to-obtain-the-middle-of-the-linked-list/
  leetcode: https://leetcode.com/problems/middle-of-the-linked-list/
---

Two walkers moving at different speeds can find the middle in one pass.

Start both pointers at the head of `1 → 2 → 3 → 4 → 5`. Move one by two links and the other by one. When the faster one reaches 5, the slower one is at 3.

Repeat with four nodes. Changing the starting position of the fast pointer selects which of the two middle nodes to return.

For four nodes, starting both pointers on the first node picks the third node. Starting the fast pointer one link ahead picks the second, provided the loop continues only while the fast pointer and its successor exist.
