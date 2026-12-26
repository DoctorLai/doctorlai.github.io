---
slug: teaching-kids-day-166-leaf-similar-trees-by-recursive-depth-first-search-algorithm
title: "Leaf Similar Trees by Recursive Depth First Search Algorithm"
description: "We can compare two trees by listening only for leaves."
date: 2021-05-04
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Leaf sequences, Depth-first search, Recursion]
lesson:
  day: 166
  titleZh: "深度优先算法判断两二叉树是否树叶相似"
  seconds: 893
  youtube: "WCGC7is0d1c"
  bilibili: https://www.bilibili.com/video/BV1uB4y1w75u/
  helloacm: https://helloacm.com/teaching-kids-programming-leaf-similar-trees-by-recursive-depth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/leaf-similar-trees/
  related: [91, 438]
---

We can compare two trees by listening only for leaves.

A left-first [depth-first walk](/posts/teaching-kids-day-263-find-if-path-exists-in-graph-via-depth-first-search-algorithm) of a tree with left leaf 2 and right leaves 4 and 6 yields `2, 4, 6`. A different tree can yield the same sequence with 2 and 4 on the left.

A node with one missing child is still internal. Yield a value only when both child links are absent.

A good negative test is a pair of trees with the same leaf values in different orders. Sorting their leaves before comparing would incorrectly make those two trees look equivalent.

A [leaf generator](/posts/teaching-kids-day-60-re-implement-the-enumerate-in-python-using-yield-in-a-generator) can stop as soon as two yielded values differ. If the first leaves disagree, neither traversal has to enter its root's right subtree, provided the first leaves came from the left.
