---
slug: teaching-kids-day-271-dp-number-of-unique-binary-search-trees-catalan-numbers
title: "DP: Number of Unique Binary Search Trees (Catalan Numbers)"
description: "How many different search-tree shapes can hold the keys 1, 2 and 3?"
date: 2021-08-29
updated: 2026-12-26
tags: [Teaching Kids Programming, Combinatorics, Binary search trees, Catalan numbers, Dynamic programming]
lesson:
  day: 271
  titleZh: "计算唯一二叉搜索树数量的动态规划算法(Catalan数)"
  seconds: 1362
  youtube: "PN2i1V4vFW0"
  bilibili: https://www.bilibili.com/video/BV1ng411L7NU/
  helloacm: https://helloacm.com/teaching-kids-programming-dynamic-programming-algorithms-to-count-the-number-of-unique-binary-search-trees-catalan-numbers/
  leetcode: https://leetcode.com/problems/unique-binary-search-trees/
  justyy: https://justyy.com/archives/71225
  related: [708, 707]
---

How many different search-tree shapes can hold the keys 1, 2 and 3?

Choose 2 as the root and each side has one forced shape. Choose 1 or 3 and the two remaining keys can form two different shapes on the other side. The total is `2 + 1 + 2 = 5`.

Multiply the [independent left and right counts](/posts/teaching-kids-day-499-introduction-to-cartesian-product-math) for each root. An empty branch contributes one choice, not zero.

Four keys give five shapes when the root is the smallest, two when it is the next key, two more for the third and five for the largest. The following table includes the empty tree at index zero.

```python
counts = [1]
for size in range(1, 5):
    counts.append(sum(counts[i] * counts[size - 1 - i] for i in range(size)))
print(counts)  # [1, 1, 2, 5, 14]
```

The empty subtree needs a count of one. When the smallest key is the root, there is exactly one way to leave its left side empty. Multiplying by zero here would erase every such tree.
