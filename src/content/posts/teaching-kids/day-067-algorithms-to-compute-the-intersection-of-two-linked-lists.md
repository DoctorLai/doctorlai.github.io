---
slug: teaching-kids-day-67-algorithms-to-compute-the-intersection-of-two-linked-lists
title: "Algorithms to Compute the Intersection of Two Linked Lists"
description: "Two linked lists intersect only if they share an actual node."
date: 2021-01-25
updated: 2026-12-26
tags: [Teaching Kids Programming, Linked lists, Intersection, Two pointers, Node identity]
lesson:
  day: 67
  titleZh: "求两条单向链表交点的算法"
  seconds: 1127
  youtube: "yotJBx0EM7k"
  bilibili: https://www.bilibili.com/video/BV1mf4y1k7w8/
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-compute-the-intersection-of-two-linked-lists/
  practice: https://leetcode.com/problems/intersection-of-two-linked-lists/
  related: [41, 53]
---

Two linked lists intersect only if they share an actual node.

Draw `A → B → X → Y` and `C → X → Y`. The first pointer has one extra node to travel before X. Measure [both lengths](/posts/teaching-kids-day-325-length-of-a-linked-list-recursion-iterative-algorithm) and give that pointer a one-step head start.

Another way to cancel the difference is to switch each pointer to the other head at the end. Compare [references](/posts/teaching-kids-day-429-pass-by-values-references-or-object-references-in-python), not the labels on the boxes.

If the lists are disjoint, both pointers eventually reach the empty link together after switching heads. That shared `None` means no intersection; it is not a node to include in the result.

After two singly linked lists meet they cannot split again: the shared node has only one next link. Two nonempty lists that end at different nodes therefore cannot intersect.
