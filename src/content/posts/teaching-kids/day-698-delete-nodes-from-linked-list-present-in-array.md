---
slug: teaching-kids-day-698-delete-nodes-from-linked-list-present-in-array
title: "Delete Nodes From Linked List Present in Array"
description: "How do we delete every listed value, including a whole run at the head?"
date: 2024-08-02
updated: 2026-12-26
tags: [Teaching Kids Programming, Linked lists, Hash sets, Node deletion, Sentinel nodes]
lesson:
  day: 698
  titleZh: "从链表中删除存在数组列表里的节点"
  seconds: 692
  youtube: "xfTMrtaLs08"
  bilibili: https://www.bilibili.com/video/BV1rBDDY2EpE/
  weibo: https://weibo.com/1858482220/OF2sFl2jy
  helloacm: https://helloacm.com/teaching-kids-programming-delete-nodes-from-linked-list-present-in-array/
  leetcode: https://leetcode.com/problems/delete-nodes-from-linked-list-present-in-array/
  related: [48, 245]
---

How do we delete every listed value, including a whole run at the head?

Put the [forbidden values in a set](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph). For `2 → 2 → 3 → 4` and forbidden values 2 and 4, a dummy predecessor lets us bypass both leading twos, retain 3 and unlink 4.

After bypassing a node, check the new successor without advancing the predecessor. Return the dummy's next link.

A useful check is to compare the surviving values with a filtered copy of the original sequence. The actual linked-list solution also needs to preserve their order, including duplicates of any value that was not forbidden.

If every node is forbidden, the dummy node's next link eventually becomes empty. Return that link, not the original head. The same return rule works when the first several nodes are deleted.
