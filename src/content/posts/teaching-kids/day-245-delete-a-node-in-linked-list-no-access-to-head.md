---
slug: teaching-kids-day-245-delete-a-node-in-linked-list-no-access-to-head
title: "Delete a Node in Linked List (No Access to HEAD)"
description: "How do we remove a node if we cannot reach the link pointing to it?"
date: 2021-07-22
updated: 2026-12-26
tags: [Teaching Kids Programming, Linked lists, Node deletion, Successor nodes, Pointers]
lesson:
  day: 245
  titleZh: "删除链表中的指定节点(无法访问头节点)"
  seconds: 974
  youtube: "YClbls2J6_o"
  bilibili: https://www.bilibili.com/video/BV1cU4y1H7yV/
  helloacm: https://helloacm.com/teaching-kids-programming-delete-node-in-a-linked-list/
  leetcode: https://leetcode.com/problems/delete-node-in-a-linked-list/
  related: [48, 421]
---

How do we remove a node if we cannot reach the link pointing to it?

Given the middle node B in `A → B → C → D`, copy C's value into B and make B point to D. The visible sequence becomes `A → C → D`.

The physical node that disappeared was C. This trick changes values and requires a successor, so it cannot handle the tail.

Suppose another part of the program holds a [reference](/posts/teaching-kids-day-429-pass-by-values-references-or-object-references-in-python) to B. After the operation that reference still works, but it now reads the value C. This is why the exercise specifies the visible sequence rather than the [identities of the surviving nodes](/posts/teaching-kids-day-67-algorithms-to-compute-the-intersection-of-two-linked-lists).

A tail node has no successor to copy. Even if we erase the value stored there, its predecessor still points to it. That is why the exercise excludes deletion of the tail.
