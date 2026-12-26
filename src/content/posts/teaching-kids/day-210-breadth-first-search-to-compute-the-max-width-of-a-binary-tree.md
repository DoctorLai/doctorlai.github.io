---
slug: teaching-kids-day-210-breadth-first-search-to-compute-the-max-width-of-a-binary-tree
title: "Breadth First Search to Compute the Max Width of a Binary Tree"
description: "A tree level can be wider than the number of nodes it contains."
date: 2021-06-17
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary trees, Breadth-first search, Tree width]
lesson:
  day: 210
  titleZh: "广度优先算法求二叉树最大宽度"
  seconds: 1096
  youtube: "JMA6OCkffSc"
  bilibili: https://www.bilibili.com/video/BV1bw411f7BX/
  helloacm: https://helloacm.com/teaching-kids-programming-breadth-first-search-algorithm-to-compute-the-max-width-of-a-binary-tree/
  leetcode: https://leetcode.com/problems/maximum-width-of-binary-tree/
  related: [211, 569]
---

A tree level can be wider than the number of nodes it contains.

Give the root position 0 and children `2i` and `2i + 1` within the next level. Two grandchildren at positions 0 and 3 span four slots even if both middle slots are empty.

Carry positions in the [queue](/posts/teaching-kids-day-5-introduction-to-queue-data-structure-and-examples) and subtract the first position on each level before generating children to keep the numbers small.

Imagine numbering a level from a million instead of zero. Subtracting a million changes neither the gaps nor the width. The same cancellation is why rebasing the positions works level after level.

Compare two nodes sitting next to each other with two at opposite ends of a level of eight slots. Both queues hold two actual nodes. The widths are 2 and 8, so the queue length alone cannot be used.
