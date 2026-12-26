---
slug: teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph
title: "Introduction to Set in Python and the Venn Graph"
description: "What information disappears when we draw a Venn diagram?"
date: 2020-11-26
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Sets, Venn diagrams, Python]
lesson:
  day: 6
  titleZh: "集合和维式图"
  seconds: 933
  youtube: "L6anPyrGvRo"
  bilibili: https://www.bilibili.com/video/BV1NA41147fT/
  helloacm: https://helloacm.com/teaching-kids-programming-introduction-to-venn-graph-and-set-in-python-check-unique-string/
  practice: https://leetcode.com/problems/intersection-of-two-arrays/
  related: [115, 432, 588]
---

What information disappears when we draw a Venn diagram?

Take the lists `[1, 1, 3]` and `[1, 2]`. Their sets overlap at 1. The union has three values and the first set minus the second contains only 3. No region of the diagram tells us that the first list had two ones.

Use a [frequency table](/posts/teaching-kids-day-251-implement-the-counter-method-in-python) instead if the number of copies matters.

The symmetric difference contains the values in exactly one circle. It excludes the shared 1, regardless of how many times it appeared in the original lists.

```python
left, right = {1, 3}, {1, 2}
print(sorted(left ^ right))  # [2, 3]
```

In the array exercise, try `[2, 2, 7]` and `[2, 2, 2]`. A [set intersection](/posts/teaching-kids-day-457-intersection-of-multiple-arrays-set-and-counter) gives one 2. If we were pairing up physical cards instead, we could make two pairs.
