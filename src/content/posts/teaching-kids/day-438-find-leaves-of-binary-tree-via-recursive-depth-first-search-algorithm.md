---
slug: teaching-kids-day-438-find-leaves-of-binary-tree-via-recursive-depth-first-search-algorithm
title: "Find Leaves of Binary Tree via Recursive Depth First Search Algorithm"
description: "Which leaves appear after the original leaves are removed?"
date: 2022-04-04
updated: 2026-12-28
tags: [Teaching Kids Programming, Trees, Leaf removal, Tree height, Depth-first search]
lesson:
  day: 438
  titleZh: "通过递归深度优先搜索算法找到二叉树的叶子"
  seconds: 666
  youtube: "1jRDaI7BKDo"
  bilibili: https://www.bilibili.com/video/BV1xa411i7g2/
  xigua: https://www.ixigua.com/7082847692056953352
  helloacm: https://helloacm.com/teaching-kids-programming-find-leaves-of-binary-tree-via-recursive-depth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/find-leaves-of-binary-tree/
  related: [179, 470, 86]
---

Which leaves appear after the original leaves are removed?

Give each leaf removal round zero. A parent is ready one round after the last of its children disappears, so its round is one plus the larger child round, treating empty branches as -1.

Append each node to the bucket for its round during a [postorder traversal](/posts/teaching-kids-day-29-binary-tree-traversal-algorithms). This simulates repeated pruning without changing a single pointer.

A chain of four nodes takes four rounds because exactly one new leaf appears per round. A [perfect tree](/posts/teaching-kids-day-7-trees-binary-trees-perfect-binary-trees-and-bfs) with seven nodes takes only three. The height determines the number of rounds, not the number of nodes.

Two leaves at different depths can disappear together. A node waits for its last child to disappear, so its removal round depends on the longest path **below** it, regardless of its distance from the root.
