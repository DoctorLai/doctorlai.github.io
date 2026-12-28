---
slug: teaching-kids-day-471-breadth-first-search-algorithm-to-find-the-sum-of-deepest-leaves-in-a-binary-tree
title: "Breadth First Search Algorithm to Find the Sum of Deepest Leaves in a Binary Tree"
description: "Why does the last nonempty queue batch contain exactly the deepest leaves?"
date: 2022-05-16
updated: 2026-12-28
tags: [Teaching Kids Programming, Trees, Binary trees, Breadth-first search, Deepest leaves]
lesson:
  day: 471
  titleZh: "广度优先搜索算法在二叉树中找到最深叶子的总和"
  seconds: 534
  youtube: "ynhO5Y4MQfY"
  bilibili: https://www.bilibili.com/video/BV1h54y1Z7Tw/
  xigua: https://www.ixigua.com/7098448216135303716
  helloacm: https://helloacm.com/teaching-kids-programming-breadth-first-search-algorithm-to-find-the-sum-of-deepest-leaves-in-a-binary-tree/
  leetcode: https://leetcode.com/problems/deepest-leaves-sum/
  related: [470, 125, 205]
---

Why does the last nonempty queue batch contain exactly the deepest leaves?

Breadth-first search visits a complete level before the next one. If any node in the last batch had a child, there would be another batch. So every node there must be a leaf.

Reset the sum at the start of each level. When the [queue](/posts/teaching-kids-day-5-introduction-to-queue-data-structure-and-examples) is empty, the last sum is the required answer.

In a tree of one node, the first batch is also the last. A loop that resets the sum after finishing a batch instead of before starting it will give zero even on this simplest example.

The largest sum need not belong to the deepest level. A root worth 100 with leaf children 1 and 2 gives a deepest-leaf sum of 3. Keeping a [running maximum](/posts/teaching-kids-day-155-implement-the-accumulate-function-in-python) would answer the wrong question.
