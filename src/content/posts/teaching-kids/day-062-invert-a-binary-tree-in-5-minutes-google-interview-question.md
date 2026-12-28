---
slug: teaching-kids-day-62-invert-a-binary-tree-in-5-minutes-google-interview-question
title: "Invert a Binary Tree in 5 Minutes (Google Interview Question)"
description: "A tree mirror needs more than one swap at the root."
date: 2021-01-20
updated: 2026-12-28
tags: [Teaching Kids Programming, Trees, Binary trees, Tree inversion, Recursion]
lesson:
  day: 62
  titleZh: "5分钟讲递归算法反转二叉树(谷哥面试题)"
  seconds: 295
  youtube: "mQ68pFOJfkk"
  bilibili: https://www.bilibili.com/video/BV1at4y167vy/
  helloacm: https://helloacm.com/teaching-kids-programming-recursive-algorithm-to-invert-a-binary-tree/
  practice: https://leetcode.com/problems/invert-binary-tree/
  related: [64, 63]
---

A tree mirror needs more than one swap at the root.

Give the root a left child B and give B a left child C. Swapping only at the root moves B to the right but leaves C on the wrong side of B.

Swap the children at every node, [stopping at empty branches](/posts/teaching-kids-day-1-recursion-in-five-minutes). Mirror the result a second time to check that every link returns to its starting place.

A small tuple is enough to test this idea. Write a node as `(value, left, right)` and use `None` for a missing branch.

```python
def mirror(node):
    if node is None:
        return None
    value, left, right = node
    return value, mirror(right), mirror(left)


tree = ("A", ("B", None, None), None)
print(mirror(mirror(tree)) == tree)  # True
```

The mirror keeps each node at the [same depth](/posts/teaching-kids-day-86-recursive-algorithm-to-compute-the-maximum-depth-of-binary-tree). A leaf reached by going left, right, right should now be reached by going right, left, left. The value at the root never moves.

This is a classic interview question, but [the coding rounds I had in 2026](/posts/2026/97-applications-107-interviews-one-offer#what-were-the-coding-rounds-like) were often harder.
