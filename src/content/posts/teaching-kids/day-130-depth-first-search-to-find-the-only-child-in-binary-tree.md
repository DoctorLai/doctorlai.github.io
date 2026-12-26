---
slug: teaching-kids-day-130-depth-first-search-to-find-the-only-child-in-binary-tree
title: "Depth First Search to Find the Only Child in Binary Tree"
description: "Each parent can contribute either zero or one to the only-child count."
date: 2021-03-29
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary trees, Depth-first search, Only children]
lesson:
  day: 130
  titleZh: "深度优先算法找单孩子节点"
  seconds: 810
  youtube: "mfh6He330aw"
  bilibili: https://www.bilibili.com/video/BV1YA411N7ki/
  helloacm: https://helloacm.com/teaching-kids-programming-depth-first-search-algorithm-to-find-the-only-child-in-binary-tree/
  practice: https://leetcode.com/problems/maximum-depth-of-binary-tree/
  related: [129]
---

Each parent can contribute either zero or one to the only-child count.

In a [recursive traversal](/posts/teaching-kids-day-29-binary-tree-traversal-algorithms), add the counts returned by the left and right subtrees. Add one more when exactly one of the two child links is empty.

A leaf has two empty links and contributes zero. Test a root with two children where each child has a single child of its own.

A compact test compares the two facts “left is missing” and “right is missing”. They disagree exactly when the node has one child.

```python
links = [(None, None), ("B", None), ("D", "E"), (None, "F")]
print(sum((left is None) != (right is None) for left, right in links))  # 2
```

A tree with seven nodes and six edges can have zero only children or six. The first picture is a [perfect tree](/posts/teaching-kids-day-7-trees-binary-trees-perfect-binary-trees-and-bfs) with three levels. The second is a chain, with one child at every non-leaf.
