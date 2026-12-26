---
slug: teaching-kids-day-47-reverse-a-linked-list-using-recursion-and-iterative-algorithms
title: "Reverse a Linked List using Recursion and Iterative Algorithms"
description: "The easiest link to lose when reversing a list is the one we still need to follow."
date: 2021-01-05
updated: 2026-12-26
tags: [Teaching Kids Programming, Linked lists, List reversal, Recursion, Iteration]
lesson:
  day: 47
  titleZh: "通过递归和迭代来对单向链表进行逆序算法"
  seconds: 1324
  youtube: "oqznPZgiP48"
  bilibili: https://www.bilibili.com/video/BV13r4y1T7yY/
  helloacm: https://helloacm.com/teaching-kids-programming-reverse-a-linked-list-using-recursion-and-iterative-algorithms/
  practice: https://leetcode.com/problems/reverse-linked-list/
  related: [1, 4, 220]
---

The easiest link to lose when reversing a list is the one we still need to follow.

On `A → B → C`, save B before pointing A backwards. Advance the previous and current pointers, then repeat until C becomes the new head.

The recursive version reverses the suffix first. On return, point the old successor back to the current node and clear the current node's old link to avoid a [cycle](/posts/teaching-kids-day-41-algorithms-to-find-the-cycle-of-a-linked-list).

After reversing `A → B → C`, follow the links all the way from C. Reaching A is only part of the test: the link after A must be empty, or a traversal may never stop.

Reversing the same chain twice should restore the original nodes in order. Keep a [reference to the old head](/posts/teaching-kids-day-429-pass-by-values-references-or-object-references-in-python) and check its identity afterwards. Matching values alone would also let a solution that copied every node pass.
