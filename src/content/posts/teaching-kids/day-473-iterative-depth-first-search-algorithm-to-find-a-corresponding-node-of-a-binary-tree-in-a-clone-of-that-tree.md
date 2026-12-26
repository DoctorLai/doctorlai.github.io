---
slug: teaching-kids-day-473-iterative-depth-first-search-algorithm-to-find-a-corresponding-node-of-a-binary-tree-in-a-clone-of-that-tree
title: "Iterative Depth First Search Algorithm to Find a Corresponding Node of a Binary Tree in a Clone of That Tree"
description: "An explicit stack can carry matching positions in two trees."
date: 2022-05-19
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Tree cloning, Depth-first search, Stacks]
lesson:
  day: 473
  titleZh: "迭代式深度优先搜索算法在二叉树的克隆树中找到对应节点"
  seconds: 557
  youtube: "tkQyjxvzGNw"
  bilibili: https://www.bilibili.com/video/BV12R4y1c7FK/
  xigua: https://www.ixigua.com/7099760765825090079
  helloacm: https://helloacm.com/teaching-kids-programming-iterative-depth-first-search-algorithm-to-find-a-corresponding-node-of-a-binary-tree-in-a-clone-of-that-tree/
  leetcode: https://leetcode.com/problems/find-a-corresponding-node-of-a-binary-tree-in-a-clone-of-that-tree/
  related: [472, 474]
---

An explicit stack can carry matching positions in two trees.

Start with a pair of roots. On each pop, compare the original node with the target. Push pairs of corresponding right children and then left children to follow [preorder](/posts/teaching-kids-day-29-binary-tree-traversal-algorithms).

The two components of a pair must always describe the same path. Returning the original component would give the right value but the wrong object.

Try pushing the left pair before the right pair. The visit order changes, but the answer should still be the same object in the clone. This checks that the algorithm depends on identity, not visit order.

A [stack of pairs](/posts/teaching-kids-day-4-reversing-a-list-using-stack) makes it impossible to pop the original node without its copy. On a tree with a missing left child, check that the two right children still enter as a single pair.
