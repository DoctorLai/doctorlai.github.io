---
slug: teaching-kids-day-153-find-root-of-n-ary-tree-using-hash-set
title: "Find Root of N-Ary Tree using Hash Set"
description: "A tree's root is the only node that nobody lists as a child."
date: 2021-04-21
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, N-ary trees, Root finding, Hash sets]
lesson:
  day: 153
  titleZh: "用哈希集合找出N叉树根节点的算法"
  seconds: 774
  youtube: "-pNmqoFUtGQ"
  bilibili: https://www.bilibili.com/video/BV1Mi4y1P7Ru/
  helloacm: https://helloacm.com/teaching-kids-programming-find-root-of-n-ary-tree-using-hash-set/
  practice: https://leetcode.com/problems/find-root-of-n-ary-tree/
  related: [152, 337, 311]
---

A tree's root is the only node that nobody lists as a child.

Suppose A lists B and C, and C lists D. Start with all four nodes as candidates and remove every child reference. Only A remains.

Use [node identity](/posts/teaching-kids-day-472-find-a-corresponding-node-of-a-binary-tree-in-a-clone-of-that-tree-via-recursive-depth-first-search-algorithm) if values can repeat. Finding two candidates would tell us that the input cannot be a single connected tree.

The [set difference](/posts/teaching-kids-day-432-find-the-difference-of-two-arrays-via-hash-set) works on the whole list of candidates. It also handles a one-node tree because there are no children to remove.

```python
nodes = set("ABCD")
children = {"A": ["B", "C"], "C": ["D"]}
for group in children.values():
    nodes.difference_update(group)
print(sorted(nodes))  # ['A']
```

Two nodes can both hold 7. If only one is a child, crossing out the value 7 would also remove the other candidate. Use node identities for the set when labels can repeat.
