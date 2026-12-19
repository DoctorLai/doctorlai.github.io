---
slug: teaching-kids-day-34-count-the-number-of-nodes-in-binary-tree-using-dfs-and-bfs
title: "Count the Number of Nodes in Binary Tree using DFS and BFS"
description: "Counting tree nodes gives two different ways to organise the unfinished work."
date: 2020-12-23
tags: [Teaching Kids Programming, Trees]
lesson:
  day: 34
  titleZh: "深度优先和广度优先算法来求二叉树的节点数"
  seconds: 624
  youtube: "t5RKqQcCsgQ"
  bilibili: https://www.bilibili.com/video/BV1Q64y1o7bL/
  helloacm: https://helloacm.com/teaching-kids-programming-count-the-number-of-nodes-in-binary-tree-using-dfs-and-bfs-algorithm/
  practice: https://leetcode.com/problems/count-complete-tree-nodes/
---

Counting tree nodes gives two different ways to organise the unfinished work.

A recursive count returns zero for an empty tree and otherwise adds one to the two child counts. A root with a two-node left branch and one right child therefore has four nodes.

A queue counts the same four visits in level order. Compare its largest size with the recursion depth for a long, thin tree.

For a chain of ten nodes, a breadth-first queue holds at most one node at a time. A recursive walk may have ten nonempty calls waiting at once, so the shape of the tree matters as much as its size.
