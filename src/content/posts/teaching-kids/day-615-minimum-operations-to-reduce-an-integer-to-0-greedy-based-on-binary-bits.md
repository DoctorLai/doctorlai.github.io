---
slug: teaching-kids-day-615-minimum-operations-to-reduce-an-integer-to-0-greedy-based-on-binary-bits
title: "Minimum Operations to Reduce an Integer to 0 (Greedy Based on Binary Bits)"
description: "A carry can run across a whole block of binary ones."
date: 2023-07-23
updated: 2026-12-26
tags: [Teaching Kids Programming, Bit manipulation, Powers of two, Greedy algorithms, Carry propagation]
lesson:
  day: 615
  titleZh: "将整数减至0的最少操作(贪心+位操作+二进制)"
  seconds: 875
  youtube: "GsFb1ENmNDw"
  bilibili: https://www.bilibili.com/video/BV1NM4y1H79j/
  xigua: https://www.ixigua.com/7261568222565302839
  helloacm: https://helloacm.com/teaching-kids-programming-minimum-operations-to-reduce-an-integer-to-0-greedy-based-on-binary-bits/
  leetcode: https://leetcode.com/problems/minimum-operations-to-reduce-an-integer-to-0/
  related: [613, 612, 616]
---

A carry can run across a whole block of binary ones.

For `111100` in binary, the [lowest set bit](/posts/teaching-kids-day-79-compute-the-number-of-set-bits-in-an-integer) is worth 4. Adding 4 produces `1000000`, or 64. One subtraction of 64 now reaches zero.

An isolated one can simply be removed. Read bits from the low end and compare the [effect of a carry](/posts/teaching-kids-day-73-add-one-to-list) with clearing each one separately.

The expression `n & -n` picks out the lowest set bit of a positive integer. For 60 it identifies the size of the step that carries through all four adjacent ones.

```python
n = 60
step = n & -n
print(step, bin(n), bin(n + step))  # 4 0b111100 0b1000000
```

Try a number with separated ones, such as `10100` in binary. Subtracting 4 removes the lowest one, leaving 16. Adding 4 here would create 24, which still needs two moves.
