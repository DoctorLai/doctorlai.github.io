---
slug: teaching-kids-day-526-finding-path-sum-in-binary-tree-via-recursive-depth-first-search-algorithm
title: "Finding Path Sum in Binary Tree via Recursive Depth First Search Algorithm"
description: "A root-to-leaf sum is complete only when we actually reach a leaf."
date: 2022-10-05
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary trees, Path sums, Depth-first search]
lesson:
  day: 526
  titleZh: "递归深度优先搜索算法查找二叉树路径之和"
  seconds: 1397
  youtube: "-JYv-G9fGRc"
  bilibili: https://www.bilibili.com/video/BV1kB4y1j7Un/
  xigua: https://www.ixigua.com/7152128121028903457
  helloacm: https://helloacm.com/teaching-kids-programming-finding-path-sum-in-binary-tree-via-recursive-depth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/path-sum/
  related: [527, 121]
---

A root-to-leaf sum is complete only when we actually reach a leaf.

Suppose the target is 8 and the root is 5. Descend with 3 still needed. Reaching a child worth 3 succeeds only if that child has no children of its own.

Subtract each visited value from the remaining target. Do not stop merely because the remainder becomes negative when later nodes may have negative values.

Put a child worth -2 below a root worth 5 and ask for a total of 3. The root alone has already exceeded the target, but the complete path is a match. This is a [counterexample to pruning](/posts/teaching-kids-day-162-sum-of-four-numbers-using-depth-first-search-algorithm) whenever the running sum becomes too large.

If the [running total](/posts/teaching-kids-day-155-implement-the-accumulate-function-in-python) already matches the target at an internal node, keep going. A remaining path of `2, -2` can bring the total back to the target at a real leaf.
