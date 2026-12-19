---
slug: teaching-kids-day-69-adding-two-linked-lists
title: "Adding Two Linked Lists"
description: "Reversed digit lists put the next carry exactly where we need it."
date: 2021-01-27
tags: [Teaching Kids Programming, Linked lists]
lesson:
  day: 69
  titleZh: "两个单向链表相加的算法(数字倒序)"
  seconds: 907
  youtube: "vUNyqdeSLr4"
  bilibili: https://www.bilibili.com/video/BV1hp4y1s7uS/
  helloacm: https://helloacm.com/teaching-kids-programming-adding-two-linked-list/
  practice: https://leetcode.com/problems/add-two-numbers/
---

Reversed digit lists put the next carry exactly where we need it.

Treat `7 → 1` as 17 and `5 → 9` as 95. The units add to 12, so write 2 and carry 1. The tens add to 11, giving 1 and another carry.

Both lists are empty now, but the last carry still needs a node. The result `2 → 1 → 1` represents 112.
