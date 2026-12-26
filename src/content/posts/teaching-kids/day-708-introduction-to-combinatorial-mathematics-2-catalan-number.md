---
slug: teaching-kids-day-708-introduction-to-combinatorial-mathematics-2-catalan-number
title: "Introduction to Combinatorial Mathematics 2 (Catalan Number)"
description: "What do balanced brackets and binary search trees have in common?"
date: 2025-06-01
updated: 2026-12-26
tags: [Teaching Kids Programming, Combinatorics, Catalan numbers, Balanced brackets, Binary search trees]
lesson:
  day: 708
  titleZh: "组合数学: 简介二(Catalan卡特兰组合数)"
  seconds: 1424
  youtube: "5E47eeSLoMs"
  bilibili: https://www.bilibili.com/video/BV1W89pBzEsG/
  weibo: https://weibo.com/1858482220/QoyDQBDex
  facebook: https://www.facebook.com/reel/775487392234134
  helloacm: https://helloacm.com/teaching-kids-programming-introduction-to-combinatorial-mathematics-2-catalan-number/
  justyy: https://justyy.com/archives/71225
  practice: https://leetcode.com/problems/unique-binary-search-trees/
  related: [271, 707]
---

What do balanced brackets and binary search trees have in common?

For three bracket pairs, match the first opening bracket with its [closing partner](/posts/teaching-kids-day-23-check-a-valid-parenthese-string). There can be zero, one or two complete pairs inside it. The remaining pairs go after it. Those cases contribute `1 × 2`, `1 × 1` and `2 × 1`, or five strings.

In a [search tree](/posts/teaching-kids-day-27-algorithms-to-search-in-a-binary-search-tree) the root makes the same split into left and right keys. Both counts follow the Catalan recurrence when the empty object counts once.

We can check the first few Catalan counts without generating any trees. In the sum, `left` counts the keys before the root and the rest belong to the right subtree.

```python
counts = [1]
for n in range(1, 6):
    counts.append(sum(counts[left] * counts[n - 1 - left] for left in range(n)))
print(counts)  # [1, 1, 2, 5, 14, 42]
```

For three keys, the middle key as root gives one shape. Either extreme as root leaves two keys on the other side, giving two shapes apiece. The total `2 + 1 + 2` matches the five bracket strings.
