---
slug: teaching-kids-day-274-recursive-dfs-to-compute-the-max-average-of-a-binary-subtree
title: "Recursive DFS to Compute the Max Average of a Binary SubTree"
description: "A subtree average needs two pieces of information from each child."
date: 2021-09-01
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Subtree averages, Depth-first search, Node counting]
lesson:
  day: 274
  titleZh: "通过递归深度优先搜索算法计算最大平均子二叉树"
  seconds: 598
  youtube: "uA-0MLzSbIg"
  bilibili: https://www.bilibili.com/video/BV1pf4y1J76Y/
  helloacm: https://helloacm.com/teaching-kids-programming-recursive-depth-first-search-algorithm-to-compute-the-max-average-of-a-binary-subtree/
  leetcode: https://leetcode.com/problems/maximum-average-subtree/
  related: [490, 149]
---

A subtree average needs two pieces of information from each child.

Return the sum and [node count](/posts/teaching-kids-day-34-count-the-number-of-nodes-in-binary-tree-using-dfs-and-bfs) together. A subtree totalling 12 over three nodes has average 4. Combining it with a leaf worth 10 and a parent worth 3 gives `25 / 5 = 5`.

A [simple average](/posts/teaching-kids-day-14-compute-the-average-and-median) of the three averages would give each branch the same weight. Compare the actual average at every possible root.

Even a leaf can be the winning subtree. For a root worth -5 with leaves -2 and -8, the largest average is -2, so initialising the best average to zero would invent a result.

Keep each sum and count as integers while comparing candidates. A sum of 7 over 3 nodes beats 9 over 4 nodes because `7 × 4 = 28` exceeds `9 × 3 = 27`.
