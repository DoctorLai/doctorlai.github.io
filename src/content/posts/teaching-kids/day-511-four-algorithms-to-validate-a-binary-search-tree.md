---
slug: teaching-kids-day-511-four-algorithms-to-validate-a-binary-search-tree
title: "Four Algorithms to Validate a Binary Search Tree"
description: "Different search-tree validators must enforce the same global order."
date: 2022-08-16
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary search trees, Range validation, Inorder traversal]
lesson:
  day: 511
  titleZh: "判别二叉搜索树的四种算法"
  seconds: 967
  youtube: "dZZFwD8qQLo"
  bilibili: https://www.bilibili.com/video/BV1ZV4y1s79t/
  xigua: https://www.ixigua.com/7133318134076801550
  helloacm: https://helloacm.com/teaching-kids-programming-four-algorithms-to-validate-a-binary-search-tree/
  leetcode: https://leetcode.com/problems/validate-binary-search-tree/
  related: [28, 208]
---

Different search-tree validators must enforce the same global order.

A node worth 12 below the left child of 10 is invalid even when its own parent is 5. A bounds check catches the inherited upper limit. An inorder list exposes a decrease.

Try a recursive range check, a subtree minimum-and-maximum check, a full inorder list and a streaming inorder comparison. Include equal keys when testing [strict ordering](/posts/teaching-kids-day-349-algorithms-to-check-if-linked-list-strictly-increasing).

Compare a tree whose root has an equal-valued left child with a valid tree of two distinct values. A [nondecreasing](/posts/teaching-kids-day-68-algorithm-to-check-if-array-is-monotonic) inorder check would accept the duplicate. The strict version must reject equality as well as a decrease.

An inorder check can stop at the first offending pair. Remember just the previously visited key and compare it with the current one. Using zero as an initial key would wrongly reject a tree beginning with a negative number.
