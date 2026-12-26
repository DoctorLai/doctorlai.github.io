---
slug: teaching-kids-day-82-recursive-algorithm-to-merge-two-binary-trees
title: "Recursive Algorithm to Merge Two Binary Trees"
description: "Merging two trees means lining up positions, not sorting their values."
date: 2021-02-09
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary trees, Tree merging, Recursion]
lesson:
  day: 82
  titleZh: "递归算法合并两个二叉树"
  seconds: 696
  youtube: "NkB9ilZ1Qww"
  bilibili: https://www.bilibili.com/video/BV1KA411g77j/
  helloacm: https://helloacm.com/teaching-kids-programming-recursive-algorithm-to-merge-two-binary-trees/
  practice: https://leetcode.com/problems/merge-two-binary-trees/
  related: [216, 62]
---

Merging two trees means lining up positions, not sorting their values.

Roots worth 2 and 5 produce a root worth 7. If only the first tree has a left child, that branch survives without any addition. Recurse separately on each matching pair of child positions.

Decide whether to copy a surviving branch or reuse it. [Changing a reused node later](/posts/teaching-kids-day-429-pass-by-values-references-or-object-references-in-python) will also change an input tree.

A quick check is to [add up all the values](/posts/teaching-kids-day-51-double-ended-queue-to-perform-a-bfs-to-sum-nodes-in-a-tree) in each tree. The merged total should equal the sum of the two input totals, whether or not any of their child positions overlap.

Picture two roots, one with only a left child and one with only a right child. The output has three nodes. Only the root position needs an addition; each child comes straight from one input.
