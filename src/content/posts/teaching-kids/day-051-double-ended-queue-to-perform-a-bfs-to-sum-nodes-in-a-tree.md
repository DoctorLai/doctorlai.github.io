---
slug: teaching-kids-day-51-double-ended-queue-to-perform-a-bfs-to-sum-nodes-in-a-tree
title: "Double-Ended Queue to Perform a BFS to Sum Nodes in a Tree"
description: "A queue lets us add tree values in exactly the order we see them."
date: 2021-01-09
updated: 2026-12-26
tags: [Teaching Kids Programming, Stacks and queues, Breadth-first search, Trees, Deque]
lesson:
  day: 51
  titleZh: "双头队列和用广度优先算法来求二叉树节点之和"
  seconds: 1125
  youtube: "00hltSlNVxE"
  bilibili: https://www.bilibili.com/video/BV1iX4y1M7Es/
  helloacm: https://helloacm.com/deque-bfs-sum-of-tree-nodes/
  practice: https://leetcode.com/problems/maximum-level-sum-of-a-binary-tree/
  related: [125, 5]
---

A queue lets us add tree values in exactly the order we see them.

Start with a root worth 7. Remove it, add 7 to the total and append its children 2 and 9. After those two removals the total is 18 and the queue is empty.

Use `deque.popleft()` so that removing a node does not shift a whole list. What should the sum of an empty tree be?

Set the total to zero before testing the queue. An empty tree adds nothing, and a tree with a single negative value should return that value rather than zero.

To find the level with the biggest sum, [save the queue length](/posts/teaching-kids-day-7-trees-binary-trees-perfect-binary-trees-and-bfs) before adding any children. Reset the subtotal after that many removals. If two levels tie, keeping the first maximum gives the shallower level.
