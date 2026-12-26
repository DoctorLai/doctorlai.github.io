---
slug: teaching-kids-day-40-fast-and-slow-pointer-to-obtain-the-middle-of-the-linked-list
title: "Fast and Slow Pointer to Obtain the Middle of the Linked List"
description: "Two walkers moving at different speeds can find the middle in one pass."
date: 2020-12-29
updated: 2026-12-26
tags: [Teaching Kids Programming, Linked lists, Fast and slow pointers, Middle node, Single pass]
lesson:
  day: 40
  titleZh: "快慢指针求单向链表中间的算法"
  seconds: 853
  youtube: "iyQ-uHCgH_I"
  bilibili: https://www.bilibili.com/video/BV1nX4y1T77z/
  helloacm: https://helloacm.com/teaching-kids-programming-fast-and-slow-pointer-to-obtain-the-middle-of-the-linked-list/
  leetcode: https://leetcode.com/problems/middle-of-the-linked-list/
  related: [421, 41, 53]
---

Two walkers moving at different speeds can find the middle in one pass.

Start both pointers at the head of `1 → 2 → 3 → 4 → 5`. Move one by two [links](/posts/teaching-kids-day-39-the-linked-list-data-structure) and the other by one. When the faster one reaches 5, the slower one is at 3.

Repeat with four nodes. Changing the starting position of the fast pointer selects which of the two middle nodes to return.

For four nodes, starting both pointers on the first node picks the third node. Starting the fast pointer one link ahead picks the second, provided the loop continues only while the fast pointer and its successor exist.

After three rounds the fast pointer has followed six links and the slow one has followed three. This two-to-one distance holds at every round, which is why no [length counter](/posts/teaching-kids-day-325-length-of-a-linked-list-recursion-iterative-algorithm) is needed.
