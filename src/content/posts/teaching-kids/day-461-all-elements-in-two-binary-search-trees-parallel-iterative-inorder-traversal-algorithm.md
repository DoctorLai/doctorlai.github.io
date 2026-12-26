---
slug: teaching-kids-day-461-all-elements-in-two-binary-search-trees-parallel-iterative-inorder-traversal-algorithm
title: "All Elements in Two Binary Search Trees (Parallel Iterative Inorder Traversal Algorithm)"
description: "Two search trees can supply their numbers as two sorted streams."
date: 2022-05-01
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary search trees, Inorder traversal, Merging]
lesson:
  day: 461
  titleZh: "两二叉搜索树的所有元素(并行中序遍例算法)"
  seconds: 1034
  youtube: "LEwvUO7xYoA"
  bilibili: https://www.bilibili.com/video/BV1ZY411w7BJ/
  xigua: https://www.ixigua.com/7092850127097987615
  helloacm: https://helloacm.com/teaching-kids-programming-all-elements-in-two-binary-search-trees-parallel-iterative-inorder-traversal-algorithm/
  leetcode: https://leetcode.com/problems/all-elements-in-two-binary-search-trees/
  related: [19, 266, 310]
---

Two search trees can supply their numbers as two sorted streams.

Keep a [stack](/posts/teaching-kids-day-4-reversing-a-list-using-stack) of pending [inorder visits](/posts/teaching-kids-day-208-binary-tree-inorder-traversal-via-recursion-or-iteration) for each tree. If their next values are 3 and 5, emit 3 and advance only that traversal. The 5 stays available for the next comparison.

Once one stack is exhausted, drain the other. This avoids building two complete intermediate lists before merging.

The two traversals behave like sorted iterators. With list inputs we can test the merge separately from the tree logic and check that equal keys from both trees are kept.

```python
from heapq import merge
print(list(merge([1, 3, 8], [2, 3, 5])))  # [1, 2, 3, 3, 5, 8]
```

If the first traversal runs out early, the second one is already in sorted order. Append its remaining values directly. An empty tree at the start is just the earliest possible instance of this case.
