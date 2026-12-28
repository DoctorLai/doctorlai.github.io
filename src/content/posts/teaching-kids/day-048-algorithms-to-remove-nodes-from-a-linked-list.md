---
slug: teaching-kids-day-48-algorithms-to-remove-nodes-from-a-linked-list
title: "Algorithms to Remove Nodes from a Linked List"
description: "Removing the head should not require a completely different deletion algorithm."
date: 2021-01-06
updated: 2026-12-28
tags: [Teaching Kids Programming, Linked lists, Node deletion, Sentinel nodes, Pointers]
lesson:
  day: 48
  titleZh: "单向链表的删除节点的算法"
  seconds: 1526
  youtube: "DeS-JhlnBAY"
  bilibili: https://www.bilibili.com/video/BV1p54y147WN/
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-remove-nodes-from-a-linked-list/
  practice: https://leetcode.com/problems/remove-linked-list-elements/
  related: [698, 245, 345]
---

Removing the head should not require a completely different deletion algorithm.

Put a dummy node before `2 → 2 → 5` and remove every 2. When the next node matches, bypass it and keep the predecessor in place. Its new neighbour might also match.

After both removals the dummy points to 5. Run the same steps on a list made entirely of twos and check what the dummy points to.

Run through `2 → 2` with the dummy node still in place. The predecessor doesn't move on either deletion, and its final empty link is exactly the [new head](/posts/teaching-kids-day-39-the-linked-list-data-structure) the function should return.

Once we have kept a node we never need to look behind it again. Try removing 2 from `1 → 2 → 3 → 2`: the final deletion must set the link after 3 to `None`.
