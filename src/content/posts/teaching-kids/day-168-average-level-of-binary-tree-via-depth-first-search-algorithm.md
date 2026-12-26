---
slug: teaching-kids-day-168-average-level-of-binary-tree-via-depth-first-search-algorithm
title: "Average Level of Binary Tree via Depth First Search Algorithm"
description: "How can we average a level when a traversal visits its nodes far apart?"
date: 2021-05-06
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary trees, Depth-first search, Level averages]
lesson:
  day: 168
  titleZh: "深度优先算法计算二叉树每层的平均值"
  seconds: 1021
  youtube: "WTvGcjZJu1o"
  bilibili: https://www.bilibili.com/video/BV1x64y127g2/
  helloacm: https://helloacm.com/teaching-kids-programming-average-level-of-binary-tree-via-depth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/average-of-levels-in-binary-tree/
  related: [167, 126]
---

How can we average a level when a traversal visits its nodes far apart?

Keep [a sum and a count](/posts/teaching-kids-day-14-compute-the-average-and-median) at every depth. Seeing 4 at depth two changes that pair to `(4, 1)`. Later a 10 at the same depth changes it to `(14, 2)`.

Compute the averages after traversal. Averaging two subtree averages directly would give the wrong weight to a subtree containing more nodes.

Imagine one branch contributes just 10 and another contributes three zeroes at the same depth. Averaging 10 and 0 gives 5, but the four nodes actually average 2.5. Keeping the count alongside each partial sum preserves that weight.

In a [depth-first walk](/posts/teaching-kids-day-263-find-if-path-exists-in-graph-via-depth-first-search-algorithm) the first visit to a depth creates a new pair of counters. Subsequent visits update that pair. We need one pair per level even if a level contains thousands of nodes.
