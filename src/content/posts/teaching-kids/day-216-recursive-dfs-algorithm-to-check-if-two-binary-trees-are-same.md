---
slug: teaching-kids-day-216-recursive-dfs-algorithm-to-check-if-two-binary-trees-are-same
title: "Recursive DFS Algorithm to Check If Two Binary Trees are Same"
description: "Two trees are equal only when both shape and values agree."
date: 2021-06-23
updated: 2026-12-28
tags: [Teaching Kids Programming, Trees, Binary trees, Depth-first search, Tree equality]
lesson:
  day: 216
  titleZh: "递归深度优先算法判断两二叉树是否相等"
  seconds: 521
  youtube: "j5lICLFenuo"
  bilibili: https://www.bilibili.com/video/BV1Uy4y1T7CJ/
  helloacm: https://helloacm.com/teaching-kids-programming-recursive-depth-first-search-algorithm-to-check-if-two-binary-trees-are-same/
  leetcode: https://leetcode.com/problems/same-tree/
  related: [217, 82, 63]
---

Two trees are equal only when both shape and values agree.

A [recursive comparison](/posts/teaching-kids-day-1-recursion-in-five-minutes) accepts two empty positions, rejects exactly one empty position, then compares the two values. Matching roots still need matching left branches and matching right branches.

Put a 2 on the left of one root and on the right of the other. The same preorder values can hide the difference.

To make the drawings unambiguous, include a marker for every empty child in a [preorder listing](/posts/teaching-kids-day-29-binary-tree-traversal-algorithms). The two example trees then give different sequences even though their nonempty values appear in the same order.

A mismatch in shape can end the search before we inspect any deeper values. A pair of absent children counts as a match, so a missing left branch does not excuse us from comparing the right branches.
