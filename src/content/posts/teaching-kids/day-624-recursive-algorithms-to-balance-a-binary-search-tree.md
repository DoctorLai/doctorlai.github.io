---
slug: teaching-kids-day-624-recursive-algorithms-to-balance-a-binary-search-tree
title: "Recursive Algorithms to Balance a Binary Search Tree"
description: "A badly skewed search tree already contains the information needed to balance it."
date: 2023-08-24
tags: [Teaching Kids Programming, Trees]
lesson:
  day: 624
  titleZh: "平衡二叉搜索树的递归算法"
  seconds: 1040
  youtube: "s_Dy6lbQeOQ"
  bilibili: https://www.bilibili.com/video/BV1bp4y1N73D/
  xigua: https://www.ixigua.com/7273422215964852792
  helloacm: https://helloacm.com/teaching-kids-programming-recursive-algorithms-to-balance-a-binary-search-tree/
  leetcode: https://leetcode.com/problems/balance-a-binary-search-tree/
---

A badly skewed search tree already contains the information needed to balance it.

An inorder walk of the chain `1 → 2 → 3 → 4 → 5` produces a sorted sequence. Make 3 the root and recursively choose middle elements for the two remaining ranges.

The new tree can fit in three levels instead of five. Compare its inorder output with the original to check that balancing lost no keys.

Rebuilding from middle elements need not create new nodes. Store the node references in inorder, then assign new left and right links for every range. Be sure that an empty range clears the old link rather than leaving a stale branch attached.
