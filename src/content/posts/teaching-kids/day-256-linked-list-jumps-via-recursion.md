---
slug: teaching-kids-day-256-linked-list-jumps-via-recursion
title: "Linked List Jumps via Recursion"
description: "A number in a node can tell us how far its new link should jump."
date: 2021-08-09
updated: 2026-12-26
tags: [Teaching Kids Programming, Linked lists, Recursion, Node jumps, Pointers]
lesson:
  day: 256
  titleZh: "链表跳跃的递归算法"
  seconds: 535
  youtube: "hLL2ZeB1VCU"
  bilibili: https://www.bilibili.com/video/BV1n64y1s7zn/
  helloacm: https://helloacm.com/teaching-kids-programming-linked-list-jumps-via-recursion/
  practice: https://leetcode.com/problems/remove-nth-node-from-end-of-list/
  related: [53, 325, 255]
---

A number in a node can tell us how far its new link should jump.

For values `[2, 1, 2, 1]`, node zero should point to index 2 and node one should also point to index 2. A jump past the tail gives an empty link.

Save the original node order before rewiring, or resolve the targets while [returning from recursion](/posts/teaching-kids-day-1-recursion-in-five-minutes). Following an already modified link can skip the wrong distance.

An [array of references](/posts/teaching-kids-day-429-pass-by-values-references-or-object-references-in-python) gives a direct way to check the new destinations. Here `None` means that a jump would pass the final node.

```python
steps = [2, 1, 2, 1]
jumps = [i + k if i + k < len(steps) else None for i, k in enumerate(steps)]
print(jumps)  # [2, 2, None, None]
```

Suppose every entry is 1. Each new link should then be exactly its old next link. A chain that loses every second node in this test has probably counted the starting node as an extra step.
