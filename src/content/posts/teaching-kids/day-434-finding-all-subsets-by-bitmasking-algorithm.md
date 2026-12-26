---
slug: teaching-kids-day-434-finding-all-subsets-by-bitmasking-algorithm
title: "Finding All Subsets by Bitmasking Algorithm"
description: "What does a binary counter have to do with subsets?"
date: 2022-03-29
updated: 2026-12-26
tags: [Teaching Kids Programming, Bit manipulation, Subsets, Bitmasks, Binary counting]
lesson:
  day: 434
  titleZh: "通过位掩码算法查找所有子集"
  seconds: 652
  youtube: "v0TpNb4_GEg"
  bilibili: https://www.bilibili.com/video/BV1Fq4y1e73S/
  xigua: https://www.ixigua.com/7080640974908555789
  helloacm: https://helloacm.com/teaching-kids-programming-finding-all-subsets-by-bitmasking-algorithm/
  leetcode: https://leetcode.com/problems/subsets/
  related: [433, 435]
---

What does a binary counter have to do with subsets?

Label the bits from right to left with a, b and c. Mask `101` selects a and c; `000` selects nothing. Counting from 0 to 7 visits every choice exactly once.

For `n` items there are `2ⁿ` masks. Reading all `n` bits per mask explains the work involved in constructing the actual lists.

The test `mask & (1 << i)` asks whether position i is selected. Try two different masks with the same number of [set bits](/posts/teaching-kids-day-79-compute-the-number-of-set-bits-in-an-integer) and compare which letters they choose.

```python
letters = "abc"
mask = 0b101
print("".join(c for i, c in enumerate(letters) if mask & (1 << i)))  # ac
```

With three items, the eight masks run from `000` to `111`. Flipping all three bits swaps a subset with its complement. For example, `101` and `010` choose disjoint groups that together contain every item.
