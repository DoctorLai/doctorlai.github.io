---
slug: teaching-kids-day-700-generate-binary-strings-without-adjacent-zeros-breadth-first-search-algorithm
title: "Generate Binary Strings Without Adjacent Zeros (Breadth First Search Algorithm)"
description: "A queue can generate valid binary strings one length at a time."
date: 2024-08-26
updated: 2026-12-26
tags: [Teaching Kids Programming, Stacks and queues, Binary strings, Breadth-first search, Prefix generation]
lesson:
  day: 700
  titleZh: "生成不带相邻零的二进制字符串(广度优先搜索算法)"
  seconds: 591
  youtube: "XjHo066ZvGY"
  bilibili: https://www.bilibili.com/video/BV165kDY9E3M/
  weibo: https://weibo.com/1858482220/P5nVE1wQU
  helloacm: https://helloacm.com/teaching-kids-programming-generate-binary-strings-without-adjacent-zeros-breadth-first-search-algorithm/
  justyy: https://justyy.com/archives/67264
  leetcode: https://leetcode.com/problems/generate-binary-strings-without-adjacent-zeros/
  related: [702, 695, 704]
---

A queue can generate valid binary strings one length at a time.

Start with the empty string. Appending 1 is always allowed; appending 0 is allowed unless the prefix ends in 0. The second layer therefore contains `01`, `10` and `11`.

Process one complete layer before moving to the next. Compared with a [recursive walk](/posts/teaching-kids-day-263-find-if-path-exists-in-graph-via-depth-first-search-algorithm), how many unfinished strings must the [queue](/posts/teaching-kids-day-5-introduction-to-queue-data-structure-and-examples) hold at length five?

One list can hold the current layer while a comprehension builds the next one. The number of entries grows from one empty prefix to thirteen complete strings of length five.

```python
layer = [""]
for _ in range(5):
    layer = [s + bit for s in layer for bit in "01" if not s.endswith("0") or bit == "1"]
print(len(layer))  # 13
```

The layer for length two is `01, 10, 11`. The middle entry has just one child, `101`, while each of the others has two. The next layer therefore contains five strings.
