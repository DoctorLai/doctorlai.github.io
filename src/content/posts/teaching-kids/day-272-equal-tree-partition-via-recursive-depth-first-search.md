---
slug: teaching-kids-day-272-equal-tree-partition-via-recursive-depth-first-search
title: "Equal Tree Partition via Recursive Depth First Search"
description: "Cutting a single tree edge separates one complete subtree from everything else."
date: 2021-08-30
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Tree partitioning, Subtree sums, Depth-first search]
lesson:
  day: 272
  titleZh: "通过递归深度优先搜索算法进行等树划分"
  seconds: 717
  youtube: "E8ImXghy_rQ"
  bilibili: https://www.bilibili.com/video/BV1y3411B73z/
  helloacm: https://helloacm.com/teaching-kids-programming-equal-tree-partition-via-recursive-depth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/equal-tree-partition/
  related: [361, 149]
---

Cutting a single tree edge separates one complete subtree from everything else.

If the node values sum to 20, look for a proper subtree worth 10. Removing its incoming edge then leaves 10 on each side. Compute subtree totals [after visiting the children](/posts/teaching-kids-day-29-binary-tree-traversal-algorithms).

A total of zero needs special care. The root itself always has the full sum, but it has no incoming edge to cut.

Compare a single node worth zero with two zero-valued nodes joined by an edge. Both trees have a total of zero, but only the second has a legal cut. Excluding the root from the candidate list fixes the first case.

With integer values an odd total rules out an [equal split](/posts/teaching-kids-day-359-find-partition-equal-subset-sum-top-down-dynamic-programming-algorithm) immediately. For an even total, a matching subtree is enough: disconnecting it leaves the total minus that same half on the other side.
