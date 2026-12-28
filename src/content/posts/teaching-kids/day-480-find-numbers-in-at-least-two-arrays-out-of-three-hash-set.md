---
slug: teaching-kids-day-480-find-numbers-in-at-least-two-arrays-out-of-three-hash-set
title: "Find Numbers in At Least Two Arrays Out of Three (Hash Set)"
description: "How can we distinguish two occurrences from membership in two arrays?"
date: 2022-06-01
updated: 2026-12-28
tags: [Teaching Kids Programming, Hash tables, Array intersection, Hash sets, Membership tests]
lesson:
  day: 480
  titleZh: "找出至少出现在2个数组的数(哈希集合)"
  seconds: 571
  youtube: "vWV1xrL9uZs"
  bilibili: https://www.bilibili.com/video/BV1K34y1L7RJ/
  xigua: https://www.ixigua.com/7104377917693821471
  helloacm: https://helloacm.com/teaching-kids-programming-find-numbers-in-at-least-two-arrays-out-of-three-hash-set/
  leetcode: https://leetcode.com/problems/two-out-of-three/
  related: [432, 457, 115]
---

How can we distinguish two occurrences from membership in two arrays?

Take `[1, 1, 2]`, `[2, 3]` and `[3, 4]`. The repeated 1 belongs to just one input, while 2 and 3 each belong to two.

Convert each array to a set before counting memberships. Another approach takes the union of the three pairwise intersections.

The three pairwise intersections can share an element. Combining them with [set union](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) keeps that element only once, even if it belongs to all three inputs.

```python
a, b, c = {1, 2, 4}, {2, 3, 4}, {3, 4}
print(sorted((a & b) | (b & c) | (c & a)))  # [2, 3, 4]
```

For a value present in all three arrays, the answer is still one copy. If the requirement changes to **exactly** two arrays, subtract the [three-way intersection](/posts/teaching-kids-day-588-sum-the-multiples-in-a-range-using-venn-diagram-math-and-bruteforce-algorithm) from the result.
