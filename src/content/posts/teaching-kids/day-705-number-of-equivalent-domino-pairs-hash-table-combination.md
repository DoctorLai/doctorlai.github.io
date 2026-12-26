---
slug: teaching-kids-day-705-number-of-equivalent-domino-pairs-hash-table-combination
title: "Number of Equivalent Domino Pairs (Hash Table / Combination)"
description: "Turning a domino around does not make a new type of tile."
date: 2025-05-04
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Dominoes, Pair counting, Combinations]
lesson:
  day: 705
  titleZh: "等效多米诺骨牌对的数量(哈希表/组合数)"
  seconds: 1156
  youtube: "G-0tWdNqPiY"
  bilibili: https://www.bilibili.com/video/BV14SGnzXEpN/
  weibo: https://weibo.com/1858482220/PA2JHsqie
  facebook: https://www.facebook.com/justyyuk/videos/1057411543184459
  helloacm: https://helloacm.com/teaching-kids-programming-number-of-equivalent-domino-pairs-hash-table-combination/
  leetcode: https://leetcode.com/problems/number-of-equivalent-domino-pairs/
  related: [289, 607]
---

Turning a domino around does not make a new type of tile.

Give `[2, 5]` and `[5, 2]` the same key by [storing the smaller entry first](/posts/teaching-kids-day-608-find-maximum-number-of-string-pairs-fixed-size-hash-set-and-distinct-groups). If three matching tiles are already on the table, a fourth adds three new pairs.

Add the previous count before incrementing it. For four identical keys the running contributions are 0, 1, 2 and 3, giving six pairs.

A pair of matching tiles contributes once, when the second tile arrives. Adding the count before updating it prevents a tile from being paired with itself.

```python
from collections import Counter
seen = Counter()
pairs = 0
for a, b in [(2, 5), (5, 2), (3, 3), (2, 5)]:
    key = min(a, b), max(a, b)
    pairs += seen[key]
    seen[key] += 1
print(pairs)  # 3
```

A group of four matching dominoes adds `0 + 1 + 2 + 3 = 6` pairs as the tiles arrive. [Choosing two of the four positions](/posts/teaching-kids-day-519-three-algorithms-to-compute-the-combination-number-recursion-dynamic-programming-math) directly gives the same six pairs without considering arrival order.
