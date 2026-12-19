---
slug: teaching-kids-day-67-algorithms-to-compute-the-intersection-of-two-linked-lists
title: "Algorithms to Compute the Intersection of Two Linked Lists"
description: "Two linked lists intersect only if they share an actual node."
date: 2021-01-25
tags: [Teaching Kids Programming, Linked lists]
lesson:
  day: 67
  titleZh: "求两条单向链表交点的算法"
  seconds: 1127
  youtube: "yotJBx0EM7k"
  bilibili: https://www.bilibili.com/video/BV1mf4y1k7w8/
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-compute-the-intersection-of-two-linked-lists/
  practice: https://leetcode.com/problems/intersection-of-two-linked-lists/
---

Two linked lists intersect only if they share an actual node.

Draw `A → B → X → Y` and `C → X → Y`. The first pointer has one extra node to travel before X. Measure both lengths and give that pointer a one-step head start.

Another way to cancel the difference is to switch each pointer to the other head at the end. Compare references, not the labels on the boxes.
