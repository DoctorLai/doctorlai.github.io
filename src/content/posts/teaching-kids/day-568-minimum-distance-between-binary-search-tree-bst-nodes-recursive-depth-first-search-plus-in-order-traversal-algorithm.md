---
slug: teaching-kids-day-568-minimum-distance-between-binary-search-tree-bst-nodes-recursive-depth-first-search-plus-in-order-traversal-algorithm
title: "Minimum Distance Between Binary Search Tree (BST) Nodes (Recursive Depth First Search + In-Order Traversal Algorithm)"
description: "The smallest gap in a search tree appears between neighbouring inorder visits."
date: 2023-02-17
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary search trees, Inorder traversal, Minimum difference]
lesson:
  day: 568
  titleZh: "二叉搜索树(BST)节点间最小距离(递归深度优先搜索+中序遍历算法)"
  seconds: 809
  youtube: "5EtaXYkr__M"
  bilibili: https://www.bilibili.com/video/BV1r84y1J7sF/
  xigua: https://www.ixigua.com/7203477067994759680
  helloacm: https://helloacm.com/teaching-kids-programming-minimum-distance-between-bst-nodes-recursive-depth-first-search-in-order-traversal-algorithm/
  leetcode: https://leetcode.com/problems/minimum-distance-between-bst-nodes/
  related: [368, 583]
---

The smallest gap in a search tree appears between neighbouring inorder visits.

For keys 1, 4, 6 and 12 in sorted order, the gaps are 3, 2 and 6. Skipping an intermediate value cannot create a smaller gap.

Keep the previous value across recursive calls, rather than resetting it inside each subtree. The closest pair may straddle a parent and its left subtree.

Consecutive keys from an [inorder walk](/posts/teaching-kids-day-208-binary-tree-inorder-traversal-via-recursion-or-iteration) can be fed directly to [`pairwise`](/posts/teaching-kids-day-679-implement-the-pairwise-function-in-python-using-the-iterator-yield). This keeps the comparison independent of how the tree was built.

```python
from itertools import pairwise
keys = [1, 4, 6, 12]
print(min(b - a for a, b in pairwise(keys)))  # 2
```

Suppose the sorted keys include `10, 13, 14`. The gap from 10 to 14 is the sum of two smaller gaps. The same argument works between any two non-neighbours, so one of the adjacent gaps must be at least as good.
