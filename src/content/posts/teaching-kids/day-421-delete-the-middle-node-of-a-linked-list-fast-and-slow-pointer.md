---
slug: teaching-kids-day-421-delete-the-middle-node-of-a-linked-list-fast-and-slow-pointer
title: "Delete the Middle Node of a Linked List (Fast and Slow Pointer)"
description: "Which link must change when we delete the middle of a list?"
date: 2022-03-06
updated: 2026-12-28
tags: [Teaching Kids Programming, Linked lists, Fast and slow pointers, Middle node, Node deletion]
lesson:
  day: 421
  titleZh: "删除链表的中间节点(快指针和慢指针)"
  seconds: 695
  youtube: "u7nbtepWxGE"
  bilibili: https://www.bilibili.com/video/BV1oZ4y167he/
  xigua: https://www.ixigua.com/7072099336133280292
  helloacm: https://helloacm.com/teaching-kids-programming-delete-the-middle-node-of-a-linked-list-fast-and-slow-pointer/
  leetcode: https://leetcode.com/problems/delete-the-middle-node-of-a-linked-list/
  related: [40, 245, 48]
---

Which link must change when we delete the middle of a list?

On `A → B → C → D`, advancing one pointer twice as fast places the slow pointer at C, the second middle node. Keep a third pointer just behind it so B can be connected directly to D.

A one-node list has no predecessor. Deleting its middle returns an empty list.

On three nodes the slow pointer finishes on the second, leaving the first and third linked. Try two nodes next: the rule still deletes the second node, so the original head survives both tests.

Number the nodes from zero. The deletion index is `n // 2`, so lengths four and five both remove index 2. Adding a sixth node shifts the deletion one place to the right.
