---
slug: teaching-kids-day-558-count-nodes-equal-to-sum-of-descendants-recursive-depth-first-search-algorithm
title: "Count Nodes Equal to Sum of Descendants (Recursive Depth First Search Algorithm)"
description: "A descendant sum leaves out the node being tested."
date: 2023-01-21
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Descendant sums, Depth-first search, Postorder traversal]
lesson:
  day: 558
  titleZh: "二叉树节点等于后代总和数(递归深度优先搜索算法)"
  seconds: 774
  youtube: "8JvHbc8n7Gk"
  bilibili: https://www.bilibili.com/video/BV1xx4y1M7E1/
  xigua: https://www.ixigua.com/7192295169574568482
  helloacm: https://helloacm.com/teaching-kids-programming-count-nodes-equal-to-sum-of-descendants-recursive-depth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/count-nodes-equal-to-sum-of-descendants/
  related: [490, 343]
---

A descendant sum leaves out the node being tested.

Suppose a root worth 5 has two leaves worth 2 and 3. The child subtrees total 5, so the root qualifies. The total passed upwards must be 10 because it also includes the root.

A leaf has no descendants and therefore compares its value with zero. Use that case to distinguish descendants from a whole subtree.

Consider a single leaf with value zero. Its descendant sum is zero, so it qualifies. A single leaf with value 5 does not, even though its [subtree sum](/posts/teaching-kids-day-149-subtree-with-maximum-value-via-recursive-dfs-algorithm) is exactly 5.

Put a new root worth 10 above the example tree. Its descendants include the old root 5 as well as 2 and 3, so the new root also qualifies. Passing only the old descendant sum would miss it.
