---
slug: teaching-kids-day-380-check-if-every-row-column-contains-1-n-xor-and-hash-set
title: "Check if Every Row/Column Contains 1-N (XOR and Hash Set)"
description: "How can we check that every row and column contains exactly the numbers from 1 to n?"
date: 2022-01-09
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Matrices, XOR, Hash sets]
lesson:
  day: 380
  titleZh: "检查矩阵每行和每列是否包含1-N自然数"
  seconds: 1524
  youtube: "PDF4nWnfn-M"
  bilibili: https://www.bilibili.com/video/BV1AL411c7bH/
  xigua: https://www.ixigua.com/7051332369227186724
  helloacm: https://helloacm.com/teaching-kids-programming-check-if-every-row-and-column-contains-all-numbers-xor-and-hash-set/
  leetcode: https://leetcode.com/problems/check-if-every-row-and-column-contains-all-numbers/
  related: [150, 512]
---

How can we check that every row and column contains exactly the numbers from 1 to n?

When entries are already restricted to that range, a row of length `n` with `n` distinct values must contain every allowed value. Apply the same test to the columns.

[XOR](/posts/teaching-kids-day-83-find-the-single-number-in-array) alone can hide repetitions. For example, `1, 2, 2, 3, 3` has the same XOR as `1, 2, 3, 4, 5`, despite the different contents.

A single set comparison can also enforce the allowed range. Using the [transposed columns](/posts/teaching-kids-day-55-algorithm-to-transpose-a-matrix) as additional rows lets us reuse the same check.

```python
grid = [[1, 2, 3], [2, 3, 1], [3, 1, 2]]
expected = set(range(1, len(grid) + 1))
print(all(set(line) == expected for line in [*grid, *zip(*grid)]))  # True
```

A row check cannot replace the column check. The matrix `[[1, 2], [1, 2]]` passes every row, yet the first column repeats 1 and the second repeats 2.
