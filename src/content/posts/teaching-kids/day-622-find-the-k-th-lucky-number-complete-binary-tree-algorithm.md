---
slug: teaching-kids-day-622-find-the-k-th-lucky-number-complete-binary-tree-algorithm
title: "Find The K-th Lucky Number (Complete Binary Tree Algorithm)"
description: "A complete binary tree gives the lucky numbers in the right order."
date: 2023-08-18
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Lucky numbers, Complete binary trees, Level order]
lesson:
  day: 622
  titleZh: "找到第 K 个幸运数字(完全二叉树算法)"
  seconds: 683
  youtube: "zbC6LBilFjo"
  bilibili: https://www.bilibili.com/video/BV1sp4y1K78G/
  xigua: https://www.ixigua.com/7269520208329441844
  helloacm: https://helloacm.com/teaching-kids-programming-find-the-k-th-lucky-number-complete-binary-tree-algorithm/
  leetcode: https://leetcode.com/problems/find-the-k-th-lucky-number/
  related: [621, 620, 131]
---

A complete binary tree gives the lucky numbers in the right order.

Start with an empty root. Each left child appends 7 and each right child appends 8. Reading [level by level](/posts/teaching-kids-day-7-trees-binary-trees-perfect-binary-trees-and-bfs) gives the one-digit numbers, then all four two-digit numbers, then eight three-digit numbers.

Instead of building the entire tree, trace a node's route to the root and reverse the recorded left and right choices.

There are six lucky numbers with fewer than three digits. That puts the eight three-digit numbers at ranks 7 through 14. Check that the extreme paths at those ranks are all left turns and all right turns.

We can read a rank back from the tree too. Start with the empty root at rank zero. Following a 7 edge takes rank `r` to `2r + 1`, and an 8 edge takes it to `2r + 2`.
