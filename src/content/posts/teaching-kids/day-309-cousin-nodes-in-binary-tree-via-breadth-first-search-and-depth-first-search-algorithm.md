---
slug: teaching-kids-day-309-cousin-nodes-in-binary-tree-via-breadth-first-search-and-depth-first-search-algorithm
title: "Cousin Nodes in Binary Tree via Breadth First Search & Depth First Search Algorithm"
description: "Cousins in a tree share a depth but have different parents."
date: 2021-10-18
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary trees, Cousin nodes, Breadth-first search]
lesson:
  day: 309
  titleZh: "深度优先和广度优先算法判断二叉树中的表亲节点"
  seconds: 1467
  youtube: "3VwPVJa3rLQ"
  bilibili: https://www.bilibili.com/video/BV1ih411b73k/
  xigua: https://www.ixigua.com/7020549377030619684
  helloacm: https://helloacm.com/teaching-kids-programming-cousin-nodes-in-binary-tree-via-breadth-first-search-depth-first-search-algorithm/
  practice: https://leetcode.com/problems/cousins-in-binary-tree/
  related: [122, 484]
---

Cousins in a tree share a depth but have different parents.

Give B and C the same parent A. Their children D and E are cousins if D belongs to B and E to C. Merely finding both nodes in the same [queue](/posts/teaching-kids-day-5-introduction-to-queue-data-structure-and-examples) batch would also accept siblings.

Record the parent with each queued node. A [depth-first version](/posts/teaching-kids-day-263-find-if-path-exists-in-graph-via-depth-first-search-algorithm) can instead save the parent and depth when it finds each target.

If a whole breadth-first level contains only one target, the other target cannot be its cousin at a later level. That gives us an early stopping rule even when we have not visited the whole tree.

Draw a root with children B and C. Give B two children and C one. All three grandchildren share a depth, but only the pairs reaching across the two branches are cousins.
