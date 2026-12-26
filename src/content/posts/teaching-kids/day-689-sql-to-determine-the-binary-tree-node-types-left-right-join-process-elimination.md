---
slug: teaching-kids-day-689-sql-to-determine-the-binary-tree-node-types-left-right-join-process-elimination
title: "SQL to Determine the Binary Tree Node Types (Left/Right Join - Process Elimination)"
description: "Can a tree node find its children by joining a table to itself?"
date: 2024-06-07
updated: 2026-12-26
tags: [Teaching Kids Programming, SQL, Binary trees, Self join, Left join]
lesson:
  day: 689
  titleZh: "SQL 确定二叉树节点类型(左/右连接 - 过程消除算法)"
  seconds: 993
  youtube: "pu9pU8IseEo"
  bilibili: https://www.bilibili.com/video/BV1KE4m1d7Pw/
  xigua: https://www.ixigua.com/7395960950173467148
  weibo: https://weibo.com/1858482220/OpoSVbWU2
  helloacm: https://helloacm.com/teaching-kids-programming-sql-to-determine-the-binary-tree-node-types-left-right-join-process-elimination/
  leetcode: https://leetcode.com/problems/binary-tree-nodes/
  related: [682, 684]
---

Can a tree node find its children by joining a table to itself?

Give the table two aliases, parent and child. Match the parent's ID to the child's parent ID. A left join keeps a parent row even when no child exists, which is how we recognise a leaf.

A node with two children [produces two matches](/posts/teaching-kids-day-683-introduction-to-sql-inner-join-query-select). Group by node before reporting its type, and give the root condition priority.

Count the matched child ID rather than using `COUNT(*)`. A left join still creates one result row for a leaf, but the child ID on that row is null. The two counts therefore give different answers.

Draw a [binary tree](/posts/teaching-kids-day-7-trees-binary-trees-perfect-binary-trees-and-bfs) with five nodes and three leaves. Its four edges give four parent-child matches. The three leaves add one unmatched row each, so the join produces seven rows before grouping them back into five nodes.
