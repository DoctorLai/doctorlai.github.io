---
slug: teaching-kids-day-126-maximum-level-sum-of-a-binary-tree-using-dfs-algorithm
title: "Maximum Level Sum of a Binary Tree using DFS Algorithm"
description: "Depth-first search visits different levels out of order, so where do the partial sums go?"
date: 2021-03-25
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary trees, Depth-first search, Level sums]
lesson:
  day: 126
  titleZh: "深度优先算法找层节点和最大的那一层"
  seconds: 910
  youtube: "MNh4E0CnV3I"
  bilibili: https://www.bilibili.com/video/BV1jy4y1h76E/
  helloacm: https://helloacm.com/teaching-kids-programming-maximum-level-sum-of-a-binary-tree-using-dfs-algorithm/
  leetcode: https://leetcode.com/problems/maximum-level-sum-of-a-binary-tree/
  related: [125, 168]
---

Depth-first search visits different levels out of order, so where do the partial sums go?

Use depth as an array index. Visiting root 2, left child 5 and grandchild -1 produces `[2, 5, -1]`. The right child 4 arrives later and changes the middle entry to 9.

Wait until both branches are finished before taking the maximum. Return the level number, not the winning sum.

Number the root at depth zero in the array, but level one in the answer. A common off-by-one mistake is to return the winning array index without adding one.

```python
totals = [2, 9, -1]
print(totals.index(max(totals)) + 1)  # 2
```

On a tie, scan the finished totals from the root down and keep the first maximum. Updating a winner while the [traversal](/posts/teaching-kids-day-29-binary-tree-traversal-algorithms) is still adding negative values can give a different answer.
