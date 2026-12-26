---
slug: teaching-kids-day-211-depth-first-search-to-compute-the-max-width-of-a-binary-tree
title: "Depth First Search to Compute the Max Width of a Binary Tree"
description: "Depth-first search can measure a level's width before visiting the rest of the tree."
date: 2021-06-18
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary trees, Depth-first search, Tree width]
lesson:
  day: 211
  titleZh: "深度优先算法求二叉树的最大宽度"
  seconds: 733
  youtube: "wpspJg7PHbo"
  bilibili: https://www.bilibili.com/video/BV1u64y1d7fB/
  helloacm: https://helloacm.com/teaching-kids-programming-depth-first-search-algorithm-to-compute-the-max-width-of-a-binary-tree/
  leetcode: https://leetcode.com/problems/maximum-width-of-binary-tree/
  related: [210, 198]
---

Depth-first search can measure a level's width before visiting the rest of the tree.

Traverse left first and remember the first position seen at each depth. A later node at position 9 on a level that began at 5 gives a span of `9 - 5 + 1 = 5`.

Include the gaps by using [complete-tree positions](/posts/teaching-kids-day-131-bfs-algorithm-to-check-the-completeness-of-a-binary-tree). Counting only visits would measure how many nodes exist, not the width.

A missing slot must still occupy a place in the numbering. If the only two nodes have positions 4 and 7, their width is four, although a compact list of the actual nodes would have length two.

Visiting the left child first makes the first position recorded at a depth the leftmost one. Later visits can measure their distance from that fixed starting point without keeping a full row of nodes.
