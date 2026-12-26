---
slug: teaching-kids-day-114-find-the-lowest-common-ancestor-of-a-binary-tree-via-recursion
title: "Find the Lowest Common Ancestor of a Binary Tree via Recursion"
description: "Where do the paths from two nodes first meet on the way to the root?"
date: 2021-03-13
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Lowest common ancestor, Binary trees, Recursion]
lesson:
  day: 114
  titleZh: "递归算法求二叉树两节点的共同最低祖先"
  seconds: 927
  youtube: "5MUSjU7zEnk"
  bilibili: https://www.bilibili.com/video/BV1wi4y1K7dw/
  helloacm: https://helloacm.com/teaching-kids-programming-recursive-algorithm-to-find-the-lowest-common-ancestor-of-a-binary-search-tree/
  leetcode: https://leetcode.com/articles/lowest-common-ancestor-of-a-binary-tree/
  practice: https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/
  related: [510]
---

Where do the paths from two nodes first meet on the way to the root?

Search both child branches. A subtree that contains neither target returns nothing. If each side reports a target, the current node is the first common ancestor of the two paths.

When one target is already an ancestor of the other, returning that target immediately works under the assumption that both are present. No [ordering of values](/posts/teaching-kids-day-27-algorithms-to-search-in-a-binary-search-tree) is needed.

Try asking for one node in the tree and another that is missing. Returning the first target on sight no longer proves both were found. In that variant, count the matched targets as well as recording the candidate ancestor.

Draw A above B and give B two children, C and D. For targets C and D, both A and B are common ancestors. Only B receives a match from each child. A receives the finished answer from one side.
