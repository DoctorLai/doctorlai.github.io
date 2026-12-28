---
slug: teaching-kids-day-470-recursive-depth-first-search-algorithm-to-find-the-sum-of-deepest-leaves-in-a-binary-tree
title: "Recursive Depth First Search Algorithm to Find the Sum of Deepest Leaves in a Binary Tree"
description: "A depth-first traversal may discover a deeper leaf after adding several shallower ones."
date: 2022-05-15
updated: 2026-12-28
tags: [Teaching Kids Programming, Trees, Binary trees, Depth-first search, Deepest leaves]
lesson:
  day: 470
  titleZh: "递归深度优先搜索算法在二叉树中找到最深叶子的总和"
  seconds: 490
  youtube: "CbZT7MLpeJk"
  bilibili: https://www.bilibili.com/video/BV1zS4y1B7a1/
  xigua: https://www.ixigua.com/7098313963322114568
  helloacm: https://helloacm.com/teaching-kids-programming-recursive-depth-first-search-algorithm-to-find-the-sum-of-deepest-leaves-in-a-binary-tree/
  leetcode: https://leetcode.com/problems/deepest-leaves-sum/
  related: [471, 438, 206]
---

A depth-first traversal may discover a deeper leaf after adding several shallower ones.

Keep the deepest level seen and its [running leaf sum](/posts/teaching-kids-day-155-implement-the-accumulate-function-in-python). A deeper leaf replaces both records; a leaf at the same depth adds to the sum. Ignore shallower leaves.

Try a left leaf worth 9 and two deeper right-hand leaves worth 2 and 3. The final result is 5, not 14.

Visit the deeper branch first and then [swap the two branches](/posts/teaching-kids-day-62-invert-a-binary-tree-in-5-minutes-google-interview-question). Both walks should produce five. If the second walk includes the shallower 9, the depth check is missing from the addition step.

Equal depths need a different update from greater depths. The first leaf at a new depth replaces the old sum. A second leaf at that depth adds to it, even when its value is negative.
