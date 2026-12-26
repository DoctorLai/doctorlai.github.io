---
slug: teaching-kids-day-323-single-row-keyboard-via-hash-table
title: "Single-Row Keyboard via Hash Table"
description: "How far does a finger travel when every key is on one row?"
date: 2021-11-03
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Keyboard layout, Index mapping, Absolute difference]
lesson:
  day: 323
  titleZh: "用哈希表来估计在单行键盘手指移动总时间"
  seconds: 720
  youtube: "HyQnIhwzqxo"
  bilibili: https://www.bilibili.com/video/BV1PL41137Ab/
  xigua: https://www.ixigua.com/7026459790029095455
  helloacm: https://helloacm.com/teaching-kids-programming-single-row-keyboard-via-hash-table/
  leetcode: https://leetcode.com/problems/single-row-keyboard/
  related: [423, 242]
---

How far does a finger travel when every key is on one row?

For keyboard `abcde`, start at index 0 and type `bed`. The moves cost 1, 3 and 1, for a total of 5. The next move always starts at the previous key.

Build a [map from character to position](/posts/teaching-kids-day-298-introduction-to-hash-function) before reading the word. What does typing the same character twice contribute?

Pressing the same key twice adds no travel for the second press. Include the starting position in the list of stops so the first move is counted too.

```python
from itertools import pairwise
pos = {c: i for i, c in enumerate("abcde")}
stops = [0] + [pos[c] for c in "beed"]
print(sum(abs(a - b) for a, b in pairwise(stops)))  # 5
```

The keyboard need not be alphabetical. If z sits next to a, moving between them costs one step despite the gap between their [character codes](/posts/teaching-kids-day-72-introduction-to-ascii). Compute distances from the supplied layout.
