---
slug: teaching-kids-day-310-kth-smallest-element-in-a-binary-search-tree-bst-via-iterative-inorder-traversal-algorithm
title: "Kth Smallest Element in a Binary Search Tree (BST) via Iterative Inorder Traversal Algorithm"
description: "Which node does an inorder traversal visit in position k?"
date: 2021-10-19
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary search trees, Inorder traversal, Order statistics]
lesson:
  day: 310
  titleZh: "通过迭代中序遍历算法在二叉搜索树中找第K个最小元素"
  seconds: 1151
  youtube: "-TuXc3dQcGs"
  bilibili: https://www.bilibili.com/video/BV1EL4y1B7Ma/
  xigua: https://www.ixigua.com/7020904749721616932
  helloacm: https://helloacm.com/teaching-kids-programming-kth-smallest-element-in-a-bst-via-iterative-inorder-traversal-algorithm/
  leetcode: https://leetcode.com/problems/kth-smallest-element-in-a-bst/
  related: [450, 451, 461]
---

Which node does an inorder traversal visit in position k?

For a search tree rooted at 5 with left child 3 and right child 8, the [stack](/posts/teaching-kids-day-4-reversing-a-list-using-stack) initially holds 5 below 3. Pop 3 first and 5 second. The second smallest value is already known before visiting 8.

Decrement the counter on a visit, not when pushing a node that is still waiting for its left subtree.

Compare asking for the smallest and the largest keys. The smallest needs only the first left-hand descent, while the largest is the [final inorder visit](/posts/teaching-kids-day-208-binary-tree-inorder-traversal-via-recursion-or-iteration). A single routine can take very different amounts of time for these two requests.

On a very uneven tree, even the smallest key might take many steps to find. A chain leaning left makes us push every node before the first pop. A chain leaning right needs only the root for that first answer.
