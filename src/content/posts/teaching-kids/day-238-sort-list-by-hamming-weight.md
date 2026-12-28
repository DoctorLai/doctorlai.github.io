---
slug: teaching-kids-day-238-sort-list-by-hamming-weight
title: "Sort List by Hamming Weight"
description: "What happens when the number of one-bits matters more than numeric size?"
date: 2021-07-15
updated: 2026-12-28
tags: [Teaching Kids Programming, Bit manipulation, Hamming weight, Sorting, Set bits]
lesson:
  day: 238
  titleZh: "按哈明码算法排序列表"
  seconds: 976
  youtube: "O916HJkL6fs"
  bilibili: https://www.bilibili.com/video/BV19w411d7iC/
  helloacm: https://helloacm.com/teaching-kids-programming-sort-list-by-hamming-weight/
  practice: https://leetcode.com/problems/sort-integers-by-the-number-of-1-bits/
  related: [79, 81, 103]
---

What happens when the number of one-bits matters more than numeric size?

The numbers 3, 5 and 8 have bit counts 2, 2 and 1. Sorting first by this count puts 8 first. Sorting equal counts by value puts 3 before 5.

In Python, try the key `(x.bit_count(), x)`. Check where zero belongs and how a power of two compares with its predecessor.

The first part of the key counts the ones; the second settles a tie. Rearranging the input should have no effect on the answer for these distinct values.

```python
a = [5, 8, 3, 0, 2]
print(sorted(a, key=lambda x: (x.bit_count(), x)))  # [0, 2, 8, 3, 5]
```

Two [powers of two](/posts/teaching-kids-day-75-algorithms-of-power-of-two) always tie on bit count. In `[16, 3, 2, 0]`, the zero goes first, then 2 and 16 in numeric order, and finally 3 with its two set bits.
