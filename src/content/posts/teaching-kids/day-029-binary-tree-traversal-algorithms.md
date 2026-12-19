---
slug: teaching-kids-day-29-binary-tree-traversal-algorithms
title: "Binary Tree Traversal Algorithms"
description: "When should we visit a parent relative to its two children?"
date: 2020-12-18
tags: [Teaching Kids Programming, Trees]
lesson:
  day: 29
  titleZh: "二叉树的遍例算法"
  seconds: 792
  youtube: "WdBlbOmIHlc"
  bilibili: https://www.bilibili.com/video/BV1QK411u7V1/
  helloacm: https://helloacm.com/teaching-kids-programming-binary-tree-traversal-algorithms/
  practice: https://leetcode.com/problems/binary-tree-inorder-traversal/
---

When should we visit a parent relative to its two children?

Draw A above B on the left and C on the right. Preorder visits `A B C`, inorder gives `B A C`, and postorder gives `B C A`.

Keep the two recursive calls in the same order and move only the line that records the parent. Add a child below B to see how the rule applies at every depth.

If B has a right child D, the inorder sequence is `B D A C`. In postorder D comes before B, because we finish both of B's child positions before recording B itself.
