---
slug: teaching-kids-day-696-convert-array-to-linked-list-and-vice-versa
title: "Convert Array to Linked List and Vice Versa"
description: "How can we move from an array to a linked list without losing the order?"
date: 2024-07-19
tags: [Teaching Kids Programming, Linked lists]
lesson:
  day: 696
  titleZh: "链表和数组的互相转换"
  seconds: 900
  youtube: "1tta2XUJVcs"
  bilibili: https://www.bilibili.com/video/BV1EPmnYmEsx/
  xigua: https://www.ixigua.com/7425755734467412520
  weibo: https://weibo.com/1858482220/OBhbk1BCF
  helloacm: https://helloacm.com/teaching-kids-programming-convert-array-to-linked-list-and-vice-versa/
  practice: https://leetcode.com/problems/middle-of-the-linked-list/
---

How can we move from an array to a linked list without losing the order?

Read `[4, 8, 3]` from left to right, attaching each new node after a tail pointer. The resulting head leads to `4 → 8 → 3`. Without the tail, finding the end afresh for each insertion can become costly.

Walk the links back into a new array. An empty input should survive that round trip too.

A second construction reads the array backwards and inserts each item at the head. Every insertion then costs constant time and the two reversals of order cancel. Try it on a list with repeated values to check that no copies disappear.
