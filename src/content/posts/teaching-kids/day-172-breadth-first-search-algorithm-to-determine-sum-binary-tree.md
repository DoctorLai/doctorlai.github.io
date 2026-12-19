---
slug: teaching-kids-day-172-breadth-first-search-algorithm-to-determine-sum-binary-tree
title: "Breadth First Search Algorithm to Determine Sum Binary Tree"
description: "A sum tree can be checked one family at a time."
date: 2021-05-10
tags: [Teaching Kids Programming, Trees]
lesson:
  day: 172
  titleZh: "广度优先算法检查是否是Sum二叉树"
  seconds: 399
  youtube: "-U3rWXRKjU8"
  bilibili: https://www.bilibili.com/video/BV1ZN411f7MV/
  helloacm: https://helloacm.com/teaching-kids-programming-breadth-first-search-algorithm-to-determine-sum-binary-tree/
  practice: https://leetcode.com/problems/root-equals-sum-of-children/
---

A sum tree can be checked one family at a time.

Visit a root worth 9 with children 4 and 5. The sum fits, but we still need to check their children. Queue each existing child and validate every non-leaf the same way.

Treat a missing child as zero. Do not test a leaf against two missing children, or every nonzero leaf would fail.

A useful counterexample is a parent worth 4 with a single child worth 4. It satisfies the sum rule if the missing child counts as zero. Rejecting every one-child node would be too strict.
