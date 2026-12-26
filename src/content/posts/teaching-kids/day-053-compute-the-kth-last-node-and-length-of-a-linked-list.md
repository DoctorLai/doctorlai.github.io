---
slug: teaching-kids-day-53-compute-the-kth-last-node-and-length-of-a-linked-list
title: "Compute the Kth Last Node and Length of a Linked List"
description: "A fixed gap between two pointers measures distance from the end."
date: 2021-01-11
updated: 2026-12-26
tags: [Teaching Kids Programming, Linked lists, Two pointers, List length, Kth node from end]
lesson:
  day: 53
  titleZh: "求单向链表倒数第K个节点(和链表长度算法)"
  seconds: 1035
  youtube: "Mq4fKnWpyt0"
  bilibili: https://www.bilibili.com/video/BV1ry4y127vF/
  helloacm: https://helloacm.com/teaching-kids-programming-compute-the-kth-last-node-of-a-linked-list-and-length-of-a-linked-list/
  practice: https://leetcode.com/problems/remove-nth-node-from-end-of-list/
  related: [40, 325, 67]
---

A fixed gap between two pointers measures distance from the end.

For the second-to-last node of `A → B → C → D`, advance one pointer two [links](/posts/teaching-kids-day-39-the-linked-list-data-structure). Move both pointers until the leader passes D. The follower now points to C.

Count all the leader's steps to obtain the length as well. If the initial gap cannot be formed, the requested node does not exist.

The gap is easiest to understand at the extremes. A gap of one leaves the follower on the tail, while a gap equal to the whole length leaves it on the head.

To delete the node we found, we need the link just before it. Starting the follower on a [dummy node](/posts/teaching-kids-day-48-algorithms-to-remove-nodes-from-a-linked-list) moves it one position back, so deleting the head uses the same operation as deleting the tail.
