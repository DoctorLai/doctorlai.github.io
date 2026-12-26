---
slug: teaching-kids-day-219-dp-algorithms-to-compute-the-maximum-non-adjacent-tree-sum
title: "DP Algorithms to Compute the Maximum Non-Adjacent Tree Sum"
description: "Choosing a tree node prevents us from choosing its children, but not its grandchildren."
date: 2021-06-26
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Tree DP, Independent sets, Subtree sums]
lesson:
  day: 219
  titleZh: "动态规划算法求二叉树最大非相邻节点之和"
  seconds: 1232
  youtube: "NxD81K2H8pw"
  bilibili: https://www.bilibili.com/video/BV1sq4y1s7ZT/
  helloacm: https://helloacm.com/teaching-kids-programming-dynamic-programming-algorithms-to-compute-the-maximum-non-adjacent-tree-sum/
  practice: https://leetcode.com/problems/house-robber-iii/
  related: [101, 521, 149]
---

Choosing a tree node prevents us from choosing its children, but not its grandchildren.

Return [two sums from every subtree](/posts/teaching-kids-day-274-recursive-dfs-to-compute-the-max-average-of-a-binary-subtree): the best including the root and the best excluding it. Including a node forces both children into their excluded states. Excluding it lets each child choose independently.

For a root worth 5 with leaves 4 and 3, skipping the root earns 7.

At a leaf worth 4, the two returned values are 4 for taking it and 0 for skipping it. An empty branch returns two zeroes. Starting from those cases, the parent can make both decisions without visiting the same child again.

On a chain worth `4 → 5 → 4`, choosing the middle node gives 5. Choosing the root and grandchild gives 8. Taking a node rules out its child but leaves the grandchild available.
