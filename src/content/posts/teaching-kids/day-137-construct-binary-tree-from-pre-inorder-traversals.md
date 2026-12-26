---
slug: teaching-kids-day-137-construct-binary-tree-from-pre-inorder-traversals
title: "Construct Binary Tree From Pre/Inorder Traversals"
description: "Preorder tells us the next root, while inorder tells us the size of each branch."
date: 2021-04-05
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Tree reconstruction, Preorder traversal, Inorder traversal]
lesson:
  day: 137
  titleZh: "递归算法由前序和中序列表来构建二叉树"
  seconds: 982
  youtube: "UzidZxVtJKc"
  bilibili: https://www.bilibili.com/video/BV19K4y127s3/
  helloacm: https://helloacm.com/teaching-kids-programming-construct-binary-tree-from-pre-inorder-traversals/
  practice: https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/
  related: [29, 208, 709]
---

Preorder tells us the next root, while inorder tells us the size of each branch.

Given preorder `A B D C` and inorder `B D A C`, A is the root. The two entries before A in inorder must form its left subtree, so take B and D next from preorder.

With distinct values, a [table of inorder positions](/posts/teaching-kids-day-298-introduction-to-hash-function) saves a fresh search for each root.

In the left branch, the inorder sequence is `B D` and the next preorder entry is B. Nothing comes before B in that slice, so D must be its right child. The two lists determine a detail that neither list reveals on its own.

Duplicate labels break the reconstruction rule. Two nodes both labelled A give preorder `AA` and inorder `AA` whether the second node sits on the left or on the right.
