---
slug: teaching-kids-day-325-length-of-a-linked-list-recursion-iterative-algorithm
title: "Length of a Linked List (Recursion / Iterative Algorithm)"
description: "A linked list does not provide a final index from which to read its length."
date: 2021-11-05
updated: 2026-12-26
tags: [Teaching Kids Programming, Linked lists, List length, Recursion, Iteration]
lesson:
  day: 325
  titleZh: "单向双向链接求长度的递归和迭代算法"
  seconds: 541
  youtube: "DCQj51wuzd4"
  bilibili: https://www.bilibili.com/video/BV1tR4y1E7aD/
  xigua: https://www.ixigua.com/7027376642783871501
  helloacm: https://helloacm.com/teaching-kisd-programming-finding-the-length-of-a-linked-list-recursion-and-iterative-algorithm/
  practice: https://leetcode.com/problems/middle-of-the-linked-list/
  related: [39, 53, 696]
---

A linked list does not provide a final index from which to read its length.

Move a pointer along `A → B → C`, adding one at each nonempty node. The count reaches three just before the pointer becomes empty.

The recursive rule is one plus the length of the remaining list, with zero for an empty list. Which version keeps a [separate call frame](/posts/teaching-kids-day-1-recursion-in-five-minutes) for every node?

A useful check is to start the count from the second node. In a nonempty acyclic list the new length should be exactly one smaller, even when the original head was also the tail.

After measuring a list of length `n`, starting at the head and moving `n // 2` links finds the [second middle](/posts/teaching-kids-day-40-fast-and-slow-pointer-to-obtain-the-middle-of-the-linked-list) for an even length. With six nodes that means three moves to node four.
