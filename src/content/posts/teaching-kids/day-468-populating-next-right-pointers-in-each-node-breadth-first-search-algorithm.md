---
slug: teaching-kids-day-468-populating-next-right-pointers-in-each-node-breadth-first-search-algorithm
title: "Populating Next Right Pointers in Each Node (Breadth First Search Algorithm)"
description: "A next-right link connects neighbours at the same depth, even across different parents."
date: 2022-05-13
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary trees, Breadth-first search, Next-right pointers]
lesson:
  day: 468
  titleZh: "二叉树每个节点中填充下一个右指针(广度优先搜索算法)"
  seconds: 846
  youtube: "p6wTZU4OsNk"
  bilibili: https://www.bilibili.com/video/BV1LF41177i3/
  xigua: https://www.ixigua.com/7097539552042353160
  helloacm: https://helloacm.com/teaching-kids-programming-populating-next-right-pointers-in-each-node-breadth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/populating-next-right-pointers-in-each-node-ii/
  related: [92, 569]
---

A next-right link connects neighbours at the same depth, even across different parents.

Save the [queue](/posts/teaching-kids-day-5-introduction-to-queue-data-structure-and-examples) size before starting a level. As each node comes out, point the preceding node at it. After the last node, end the [chain with an empty link](/posts/teaching-kids-day-39-the-linked-list-data-structure).

Reset the predecessor for the next batch. Otherwise the last node of one level could incorrectly point down to the first node of the next.

When a level contains just one node, its next-right link must be empty. A chain is therefore a useful test: none of the nodes should point to another level, even though the queue is never very large.

Imagine two parents at the same level. The first has only a right child, the second only a left child. Those children must point across the gap even though neither has a sibling.
