---
slug: teaching-kids-day-338-contiguously-increasing-numbers-depth-first-search-and-breadth-first-search-algorithm
title: "Contiguously Increasing Numbers (Depth First Search and Breadth First Search Algorithm)"
description: "A number with consecutive increasing digits has at most one legal extension."
date: 2021-11-22
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Sequential digits, Depth-first search, Breadth-first search]
lesson:
  day: 338
  titleZh: "连续增加的数字(深度优先搜索、广度优先搜索算法)"
  seconds: 1229
  youtube: "Zhfl8Q0nQBM"
  bilibili: https://www.bilibili.com/video/BV1d34y1d7WH/
  xigua: https://www.ixigua.com/7033511715476079118
  helloacm: https://helloacm.com/teaching-kids-programming-contiguously-increasing-numbers-depth-first-search-breadth-first-search-and-math/
  practice: https://leetcode.com/problems/sequential-digits/
  related: [549, 548]
---

A number with consecutive increasing digits has at most one legal extension.

From 23 we may append 4 to make 234, then 5 to make 2345. A number ending in 9 cannot grow. Begin one chain at each digit from 1 to 9.

[Breadth-first processing](/posts/teaching-kids-day-261-find-if-path-exists-in-graph-by-breadth-first-search-algorithm) groups candidates by digit count. Stop extending a branch as soon as the next number exceeds the upper bound.

Every valid positive multi-digit number is a [contiguous slice](/posts/teaching-kids-day-339-compute-the-number-of-sublists-by-combination-in-math) of `123456789`. That observation gives an independent way to check both searches without using a queue or recursion.

```python
digits = "123456789"
values = [int(digits[i:i + 3]) for i in range(7)]
print([x for x in values if 200 <= x <= 500])  # [234, 345, 456]
```

A starting digit of 7 gives 78 and 789, then stops. Appending zero would wrap around the digit sequence, whereas the rule requires the next digit to be exactly one larger.
