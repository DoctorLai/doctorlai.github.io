---
slug: teaching-kids-day-510-algorithms-to-find-the-lowest-common-ancestor-of-a-binary-search-tree-recursion-plus-iterative
title: "Algorithms to Find the Lowest Common Ancestor of a Binary Search Tree (Recursion+Iterative)"
description: "A search tree tells us which way to look for a pair's lowest common ancestor."
date: 2022-08-14
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary search trees, Lowest common ancestor, Recursion]
lesson:
  day: 510
  titleZh: "查找二叉搜索树的最低共同祖先的算法(递归+迭代)"
  seconds: 993
  youtube: "K1WDikENRH0"
  bilibili: https://www.bilibili.com/video/BV1q14y147zT/
  xigua: https://www.ixigua.com/7132012516707664414
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-find-the-lowest-common-ancestor-of-a-binary-search-tree/
  leetcode: https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/
  related: [114, 27]
---

A search tree tells us which way to look for a pair's lowest common ancestor.

Starting at 8, targets 2 and 6 are both smaller, so descend left. At 4 the targets lie on opposite sides. Their paths split here and no deeper node can contain them both.

If a target equals the current node, stop there too. A loop can follow these comparisons without [recursion](/posts/teaching-kids-day-1-recursion-in-five-minutes).

Sorting the two target values first simplifies the comparisons. A root below the smaller target sends us right, and a root above the larger one sends us left. Any root in the closed interval is the answer when both targets exist.

For keys 3 and 9 below a root of 6, one search turns left and the other right. No single child can contain both, so 6 must be the last node the two searches share.
