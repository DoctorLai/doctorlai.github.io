---
slug: teaching-kids-day-255-pairwise-linked-list-nodes-swap-algorithm
title: "Pairwise Linked List Nodes Swap Algorithm"
description: "Swapping adjacent nodes means rewiring three links around each pair."
date: 2021-08-08
updated: 2026-12-26
tags: [Teaching Kids Programming, Linked lists, Pairwise swaps, Pointers, In-place algorithms]
lesson:
  day: 255
  titleZh: "成对链表交换算法"
  seconds: 635
  youtube: "3WyVUINXXN4"
  bilibili: https://www.bilibili.com/video/BV1jQ4y127LY/
  helloacm: https://helloacm.com/teaching-kids-programming-pairwise-linked-list-swap/
  leetcode: https://leetcode.com/problems/swap-nodes-in-pairs/
  related: [47, 256]
---

Swapping adjacent nodes means rewiring three links around each pair.

In `P → A → B → C`, save C, point P to B, B to A and A to C. The old first node A becomes the predecessor for the next pair.

A [dummy predecessor](/posts/teaching-kids-day-48-algorithms-to-remove-nodes-from-a-linked-list) makes the first swap look like every later one. Leave a final unpaired node in place.

On five nodes the two pairs swap independently and the fifth stays at the end. Swapping pairs a second time should restore the original chain, which makes a useful test for lost links.

To check that the nodes themselves moved, give the first two nodes identical values and label them A and B on paper. After one swap B must lead to A even though the printed values look unchanged.
