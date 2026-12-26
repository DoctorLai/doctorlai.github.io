---
slug: teaching-kids-day-450-kth-smallest-element-in-a-binary-search-tree-bst-via-recursive-inorder-traversal-algorithm
title: "Kth Smallest Element in a Binary Search Tree (BST) via Recursive Inorder Traversal Algorithm"
description: "A recursive inorder walk can stop as soon as it visits the kth value."
date: 2022-04-18
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary search trees, Inorder traversal, Recursion]
lesson:
  day: 450
  titleZh: "中序遍历算法求二叉搜索树第K小的元素(递归深度优先搜索)"
  seconds: 881
  youtube: "hXC0rZkI17c"
  bilibili: https://www.bilibili.com/video/BV1Qi4y1U7bB/
  xigua: https://www.ixigua.com/7088040003216867877
  helloacm: https://helloacm.com/teaching-kids-programming-kth-smallest-element-in-a-bst-via-recursive-inorder-traversal-algorithm/
  leetcode: https://leetcode.com/problems/kth-smallest-element-in-a-bst/
  related: [310, 451]
---

A recursive inorder walk can stop as soon as it visits the kth value.

For a root of 6 with left subtree containing 2 and 4, the first two visits are 2 and 4. If `k = 2`, there is no reason to inspect 6 or its right branch.

Propagate a found result through the [waiting calls](/posts/teaching-kids-day-1-recursion-in-five-minutes). Returning only from the innermost call would let the traversal continue.

A separate check for a small tree is to collect its full [inorder sequence](/posts/teaching-kids-day-208-binary-tree-inorder-traversal-via-recursion-or-iteration) once. Compare the recursive result for each `k` with the element at index `k - 1`. Include both the smallest and largest legal ranks.

If the left subtree has already supplied the answer, return it immediately. Continuing into the right subtree would visit larger keys without changing the rank we were asked for.
