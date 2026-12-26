---
slug: teaching-kids-day-87-bfs-algorithm-to-compute-the-maximum-depth-of-the-binary-tree
title: "BFS Algorithm to Compute the Maximum Depth of the Binary Tree"
description: "We can measure tree depth by counting batches of queue removals."
date: 2021-02-14
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary trees, Tree height, Breadth-first search]
lesson:
  day: 87
  titleZh: "广度优先算法求二叉树的最大深度"
  seconds: 719
  youtube: "1-Fm9eBqiBw"
  bilibili: https://www.bilibili.com/video/BV1s5411E783/
  helloacm: https://helloacm.com/teaching-kids-programming-bfs-algorithm-to-compute-the-maximum-depth-of-the-binary-tree/
  practice: https://leetcode.com/problems/maximum-depth-of-binary-tree/
  related: [86, 337]
---

We can measure tree depth by counting batches of queue removals.

Put the root in a [queue](/posts/teaching-kids-day-5-introduction-to-queue-data-structure-and-examples). Save the current queue size, take exactly that many nodes out and add their children. That finishes one level, even though the queue may not be empty.

For a [perfect seven-node tree](/posts/teaching-kids-day-7-trees-binary-trees-perfect-binary-trees-and-bfs) the batch sizes are 1, 2 and 4. The depth is three, not seven.

A useful check on the batches is that their sizes add up to the total number of nodes. A wide tree and a chain may have the same total while needing very different amounts of queue space.

Keep the root and four nodes in total. A chain gives batch sizes `[1, 1, 1, 1]`, while a root with two children and one grandchild gives `[1, 2, 1]`. Count the batches to distinguish the depths.
