---
slug: teaching-kids-day-345-insert-into-linked-list-node-insertion-algorithm
title: "Insert Into Linked List (Node Insertion Algorithm)"
description: "Where should the new node point before we insert it?"
date: 2021-11-30
tags: [Teaching Kids Programming, Linked lists]
lesson:
  day: 345
  titleZh: "链表节点插入算法"
  seconds: 698
  youtube: "OXVrsBs9a5I"
  bilibili: https://www.bilibili.com/video/BV16b4y1B7zu/
  xigua: https://www.ixigua.com/7036489085564748301
  helloacm: https://helloacm.com/teaching-kids-programming-insert-into-linked-list-node-insertion-algorithm/
  practice: https://leetcode.com/problems/design-linked-list/
---

Where should the new node point before we insert it?

To place X after B in `A → B → C`, first save the link to C in X. Only then point B at X. Inserting at the front needs a new head unless we use a dummy predecessor.

Trace insertion at the end too. The new node should inherit the old tail's empty link.

Count the links you must follow before making the change. Inserting after a known node costs only a few assignments, but looking up the node by position can still take a full traversal.
