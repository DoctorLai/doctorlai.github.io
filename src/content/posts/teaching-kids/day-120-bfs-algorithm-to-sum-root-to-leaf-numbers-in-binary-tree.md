---
slug: teaching-kids-day-120-bfs-algorithm-to-sum-root-to-leaf-numbers-in-binary-tree
title: "BFS Algorithm to Sum Root to Leaf Numbers in Binary Tree"
description: "A path of digits can travel through a queue as one running number."
date: 2021-03-19
updated: 2026-12-26
tags: [Teaching Kids Programming, Trees, Binary trees, Breadth-first search, Root-to-leaf paths]
lesson:
  day: 120
  titleZh: "广度优先算法求根节点到叶子数字之和"
  seconds: 821
  youtube: "8qISoxhOOko"
  bilibili: https://www.bilibili.com/video/BV1z64y1D79N/
  helloacm: https://helloacm.com/teaching-kids-programming-breadth-first-search-algorithm-to-sum-root-to-leaf-numbers-in-binary-tree/
  leetcode: https://leetcode.com/problems/sum-root-to-leaf-numbers/
  related: [121, 527]
---

A path of digits can travel through a queue as one running number.

Start at root 4 with children 0 and 5. Appending a digit means multiplying the prefix by ten and adding the child, giving 40 and 45. Both are leaves, so the total is 85.

Queue each node with its own prefix. Adding the prefix at every internal node would count incomplete numbers too.

A zero in the middle of a path still takes up a [decimal place](/posts/teaching-kids-day-11-compute-the-sum-of-the-digits-using-three-methods). Skipping the multiplication at that node would turn the path `4 → 0 → 2` into 42 instead of 402.

```python
prefix = 0
for digit in (4, 0, 2):
    prefix = 10 * prefix + digit
print(prefix)  # 402
```

Give a node with prefix 23 two leaf children, 1 and 5. Enqueue 231 and 235 separately. Their contribution is 466 because the [common prefix](/posts/teaching-kids-day-187-longest-common-prefix-algorithm) belongs to both completed paths.
