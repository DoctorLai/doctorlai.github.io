---
slug: teaching-kids-day-77-depth-first-search-to-check-if-leaves-same-level-in-binary-tree
title: "Depth First Search to Check If Leaves Same Level in Binary Tree"
description: "The first leaf we meet gives every later leaf a depth to match."
date: 2021-02-04
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary trees, Depth-first search, Leaf depth]
lesson:
  day: 77
  titleZh: "深度优先算法检查二叉树的叶子节点是否为同一层"
  seconds: 1165
  youtube: "XTQ-ZX4-BAQ"
  bilibili: https://www.bilibili.com/video/BV19t4y1B7ea/
  helloacm: https://helloacm.com/teaching-kids-programming-depth-first-search-algorithm-to-check-if-leaves-are-same-level-in-binary-tree/
  practice: https://leetcode.com/problems/minimum-depth-of-binary-tree/
  related: [78, 86]
---

The first leaf we meet gives every later leaf a depth to match.

Start at depth zero and add one for each edge. A leaf at depth 2 sets the reference. Finding one at depth 3 is enough to stop the search.

An absent child is not a leaf. Check a chain of three nodes: there is only one actual leaf, so all leaves have the same depth.

A shorter test tree has a root with a left leaf and a right child that has one leaf of its own. Record the depths as 1 and 2. Swapping the two branches changes which depth you see first, but not the answer.

For the minimum-depth exercise, an empty branch cannot win a comparison with a real leaf. If a node has [just one child](/posts/teaching-kids-day-130-depth-first-search-to-find-the-only-child-in-binary-tree), follow that child even though the other branch has height zero.
