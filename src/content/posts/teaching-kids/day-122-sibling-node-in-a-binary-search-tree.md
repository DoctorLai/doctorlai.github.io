---
slug: teaching-kids-day-122-sibling-node-in-a-binary-search-tree
title: "Sibling Node in a Binary Search Tree"
description: "A sibling is defined by a shared parent, not by a nearby value."
date: 2021-03-21
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary search trees, Sibling nodes, Parent links]
lesson:
  day: 122
  titleZh: "二叉搜索树中寻找兄弟节点"
  seconds: 1086
  youtube: "sIFihjk1v2s"
  bilibili: https://www.bilibili.com/video/BV1eb4y1Q7tY/
  helloacm: https://helloacm.com/teaching-kids-programming-sibling-node-in-a-binary-search-tree/
  practice: https://leetcode.com/problems/cousins-in-binary-tree/
  related: [309, 27]
---

A sibling is defined by a shared parent, not by a nearby value.

In a search tree rooted at 8 with children 4 and 12, the sibling of 4 is 12 even if the tree also contains 5. Search for 4 while keeping its parent in view.

When the target is the root or the parent has no second child, there is no sibling to return.

Change the example by removing 12. Finding 4 still succeeds, but checking the other link of its parent now gives `None`. That is different from failing to find 4 at all.

In the cousins exercise, two nodes must have the same depth but **different** parents. Store the parent with each [queue entry](/posts/teaching-kids-day-5-introduction-to-queue-data-structure-and-examples). A single level then contains everything needed to distinguish cousins from siblings.
