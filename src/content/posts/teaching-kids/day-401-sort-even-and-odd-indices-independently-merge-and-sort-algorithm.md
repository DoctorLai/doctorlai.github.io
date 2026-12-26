---
slug: teaching-kids-day-401-sort-even-and-odd-indices-independently-merge-and-sort-algorithm
title: "Sort Even and Odd Indices Independently (Merge and Sort Algorithm)"
description: "Here the parity of the position matters more than the parity of the value."
date: 2022-02-06
updated: 2026-12-26
tags: [Teaching Kids Programming, Sorting, Arrays, Index parity, Interleaving]
lesson:
  day: 401
  titleZh: "对偶数和奇数索引进行独立排序(合并和排序算法)"
  seconds: 1110
  youtube: "POM41bQj3HA"
  bilibili: https://www.bilibili.com/video/BV1Mm4y1Z7HA/
  xigua: https://www.ixigua.com/7061721085250634270
  helloacm: https://helloacm.com/teaching-kids-programming-sort-even-and-odd-indices-independently-merge-and-sort-algorithm/
  leetcode: https://leetcode.com/problems/sort-even-and-odd-indices-independently/
  related: [395, 21]
---

Here the parity of the position matters more than the parity of the value.

Split `[4, 1, 2, 3]` by index. The even-index group `[4, 2]` sorts upwards to `[2, 4]`. The odd-index group `[1, 3]` sorts downwards to `[3, 1]`.

[Interleave the results](/posts/teaching-kids-day-59-re-implement-the-zip-and-zip-longest-function-in-python) to obtain `[2, 3, 4, 1]`. For an odd-length input, which group has one extra item?

Both [slices](/posts/teaching-kids-day-22-list-in-python) of a five-element list cannot have the same length. The even indices include zero, giving their group the extra place.

```python
a = [4, 1, 2, 3, 6]
a[::2] = sorted(a[::2])
a[1::2] = sorted(a[1::2], reverse=True)
print(a)  # [2, 3, 4, 1, 6]
```

Mark the indices over `[8, 1, 2, 9]`. The even slots contain 8 and 2 and the odd slots contain 1 and 9. Filling the two sorted groups back into their own slots gives `[2, 9, 8, 1]`.
