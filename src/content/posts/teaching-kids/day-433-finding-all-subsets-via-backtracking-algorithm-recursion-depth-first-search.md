---
slug: teaching-kids-day-433-finding-all-subsets-via-backtracking-algorithm-recursion-depth-first-search
title: "Finding All Subsets via Backtracking Algorithm (Recursion / Depth First Search)"
description: "A subset can be built by deciding the fate of one element at a time."
date: 2022-03-28
updated: 2026-12-26
tags: [Teaching Kids Programming, Backtracking, Subsets, Recursion, Depth-first search]
lesson:
  day: 433
  titleZh: "通过回溯算法查找所有子集(递归/深度优先搜索)"
  seconds: 538
  youtube: "6xvK4NVT_rY"
  bilibili: https://www.bilibili.com/video/BV16u411v7uc/
  xigua: https://www.ixigua.com/7080264045994967589
  helloacm: https://helloacm.com/teaching-kids-programming-finding-all-subsets-via-backtracking-algorithm-recursion-depth-first-search/
  leetcode: https://leetcode.com/problems/subsets/
  related: [434, 435]
---

A subset can be built by deciding the fate of one element at a time.

For `[a, b]`, a branch that skips a can still choose b or skip it. The branch that takes a has the same two choices. The four leaves represent four subsets.

Append before the take branch and pop afterwards. Store a copy at each leaf so later edits cannot change earlier answers.

At the bottom of the search, an empty path is a completed choice too. Forgetting to save it gives three subsets of two items instead of four, which is easy to miss on a longer input.

Once a subset is complete, save a copy of the path. If every answer [points to the same list](/posts/teaching-kids-day-429-pass-by-values-references-or-object-references-in-python), undoing the last choice also removes it from the results we thought we had saved.
