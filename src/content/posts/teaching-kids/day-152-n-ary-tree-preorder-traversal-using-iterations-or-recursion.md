---
slug: teaching-kids-day-152-n-ary-tree-preorder-traversal-using-iterations-or-recursion
title: "N-ary Tree Preorder Traversal using Iterations or Recursion"
description: "Preorder visits a parent before any of its children."
date: 2021-04-20
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, N-ary trees, Preorder traversal, Recursion]
lesson:
  day: 152
  titleZh: "先序遍例N叉树的递归和迭代算法"
  seconds: 1166
  youtube: "2WOGmot2dMI"
  bilibili: https://www.bilibili.com/video/BV1aV411J7KF/
  helloacm: https://helloacm.com/teaching-kids-programming-n-ary-tree-preorder-traversal-algorithms-using-iterations-or-recursion/
  leetcode: https://leetcode.com/problems/n-ary-tree-preorder-traversal/
  related: [29, 337, 153]
---

Preorder visits a parent before any of its children.

For root A with children B, C and D, visit A and recurse on B first. If B has a child E, the full order is `A B E C D`.

An [explicit stack](/posts/teaching-kids-day-4-reversing-a-list-using-stack) takes the last item pushed first. Push D, C and B in that order to reproduce the recursive visit order.

Here the child lists are already in reading order. The reversal only controls how they enter the stack; it does not change the stored tree.

```python
children = {"A": ["B", "C", "D"], "B": ["E"]}
stack, order = ["A"], []
while stack:
    node = stack.pop()
    order.append(node)
    stack.extend(reversed(children.get(node, [])))
print("".join(order))  # ABECD
```

Try giving the first child a child of its own. Preorder visits that grandchild before the second child of the root. This small addition distinguishes a [stack walk from a queue walk](/posts/teaching-kids-day-575-converting-breadth-first-search-algorithm-to-iterative-preorder-order-depth-first-search-for-a-binary-tree) on the same drawing.
