---
slug: teaching-kids-day-583-closest-binary-search-tree-value-recursion-plus-inorder-traversal-plus-binary-search-algorithm
title: "Closest Binary Search Tree Value (Recursion + Inorder Traversal + Binary Search Algorithm)"
description: "Where can the closest search-tree value lie after an inorder traversal?"
date: 2023-04-09
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary search trees, Inorder traversal, Binary search]
lesson:
  day: 583
  titleZh: "查找二叉搜索树中最接近的节点(递归+中序遍历+二分搜索算法)"
  seconds: 1060
  youtube: "pAq-QIOmaWM"
  bilibili: https://www.bilibili.com/video/BV1Pa4y1K7wZ/
  xigua: https://www.ixigua.com/7222627895859446307
  helloacm: https://helloacm.com/teaching-kids-programming-closest-binary-search-tree-value-recursion-inorder-binary-search-algorithm/
  leetcode: https://leetcode.com/problems/closest-binary-search-tree-value/
  related: [584, 27, 139]
---

Where can the closest search-tree value lie after an inorder traversal?

For ordered keys `[2, 5, 9, 12]` and target 7.4, the [insertion point](/posts/teaching-kids-day-196-insertion-index-in-sorted-list-bisect-right) lies between 5 and 9. Everything farther left or right is less competitive. The closest value is 9.

Compare the two neighbours, handling insertion at either end. If the distances tie, follow the exercise's rule for choosing the smaller value.

A [binary search](/posts/teaching-kids-day-2-from-linear-search-to-binary-search-algorithm) may return the first insertion position or one past the last key. In those two cases there is just one neighbour to inspect. Otherwise compare distance first and the key itself second.

```python
target = 7.4
candidates = [5, 9]
print(min(candidates, key=lambda x: (abs(x - target), x)))  # 9
```

For a single query we can also walk down the tree and keep the nearest key seen. When the current key is below the target, its entire left branch is farther away. Only the right branch can improve the answer.
