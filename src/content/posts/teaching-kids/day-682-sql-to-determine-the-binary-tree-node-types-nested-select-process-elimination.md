---
slug: teaching-kids-day-682-sql-to-determine-the-binary-tree-node-types-nested-select-process-elimination
title: "SQL to Determine the Binary Tree Node Types (Nested Select - Process Elimination)"
description: "A table of node identifiers and parent identifiers contains enough information to classify each node."
date: 2024-05-10
updated: 2026-12-26
tags: [Teaching Kids Programming, SQL, Binary trees, Subqueries, Node classification]
lesson:
  day: 682
  titleZh: "SQL 确定二叉树节点类型(嵌套选择-过程消除)"
  seconds: 899
  youtube: "DUmLLdrcT0c"
  bilibili: https://www.bilibili.com/video/BV1xn4y1972q/
  xigua: https://www.ixigua.com/7377840062303568418
  weibo: https://weibo.com/1858482220/Oi3N5puzQ
  helloacm: https://helloacm.com/teaching-kids-programming-sql-to-determine-the-binary-tree-node-types-nested-select-process-elimination/
  leetcode: https://leetcode.com/problems/binary-tree-nodes/
  related: [689, 517]
---

A table of node identifiers and parent identifiers contains enough information to classify each node.

A [missing parent makes a root](/posts/teaching-kids-day-153-find-root-of-n-ary-tree-using-hash-set). Otherwise an identifier that appears in the parent column has a child and is an inner node. The remaining identifiers are leaves.

Check the root condition first. An existence test for children also avoids the surprising behaviour of `NOT IN` when a subquery contains a null.

Try a table containing just one node. Its parent is null and no other row refers to it, so both “has no parent” and “has no children” are true. Checking for a root first gives the intended label.

Consider nodes `(1, NULL)`, `(2, 1)` and `(3, 2)`, written as ID and parent. The parent column contains 1 and 2. After identifying 1 as the root, only 2 is an inner node and 3 is a leaf.
