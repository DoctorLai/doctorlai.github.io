---
slug: teaching-kids-day-41-algorithms-to-find-the-cycle-of-a-linked-list
title: "Algorithms to Find the Cycle of a Linked List"
description: "How can we detect a cycle without remembering every node we have visited?"
date: 2020-12-30
updated: 2026-12-26
tags: [Teaching Kids Programming, Linked lists, Cycle detection, Fast and slow pointers, Floyd's algorithm]
lesson:
  day: 41
  titleZh: "单向链表是否有环的算法"
  seconds: 816
  youtube: "xAFB12LVqPw"
  bilibili: https://www.bilibili.com/video/BV1Tp4y1B77G/
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-find-the-cycle-of-a-linked-list/
  leetcode: https://leetcode.com/problems/linked-list-cycle/
  related: [40, 84, 711]
---

How can we detect a cycle without remembering every node we have visited?

On `A → B → C → D → B`, a slow pointer takes one step while a fast pointer takes two. Once both are in the loop, the faster pointer gains one position per round and must catch up.

Compare [node identities](/posts/teaching-kids-day-67-algorithms-to-compute-the-intersection-of-two-linked-lists), not values. Two separate nodes may store exactly the same number.

Draw the slow and fast positions after each round. Starting together at A gives `(B, C)`, then `(C, B)`, then `(D, D)`. The meeting point proves there is a loop, but it need not be the loop's entrance.

A one-node list gives two tests with the same value. Point the node at itself and the two walkers meet after one round. Point it at `None` and the fast walker cannot even begin.
