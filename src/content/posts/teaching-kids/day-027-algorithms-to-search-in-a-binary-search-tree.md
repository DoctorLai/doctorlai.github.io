---
slug: teaching-kids-day-27-algorithms-to-search-in-a-binary-search-tree
title: "Algorithms to Search in a Binary Search Tree"
description: "In a binary search tree, one comparison can rule out an entire subtree."
date: 2020-12-16
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary search trees, Tree search, Ordering]
lesson:
  day: 27
  titleZh: "在二分搜索树里查找算法"
  seconds: 822
  youtube: "ZyL4iPAza-I"
  bilibili: https://www.bilibili.com/video/BV1Xa4y1H7Bc/
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-search-in-binary-search-tree/
  leetcode: https://leetcode.com/problems/search-in-a-binary-search-tree/
  related: [28, 191, 158]
---

In a binary search tree, one comparison can rule out an entire subtree.

Look for 6 below a root of 8. Go left to 3, then right to 6. The search never needs to examine the right child of 8 because every value there is larger.

Write this once as a loop and once as a [recursive call](/posts/teaching-kids-day-1-recursion-in-five-minutes). Both follow the same path, which can be as long as the tree is tall.

Build a tree by inserting the numbers 1 through 7 in increasing order, then try inserting 4 first and choosing the [middle of each remaining range](/posts/teaching-kids-day-65-convert-a-sorted-list-to-a-balanced-binary-search-tree). The keys are identical, but finding 7 takes seven visits in the first tree and just three in the second.

Trace a search for a missing key too. When a link is empty, every other branch has already been ruled out by a comparison. That empty position is also where the new key would go.
