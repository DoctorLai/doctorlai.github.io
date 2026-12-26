---
slug: teaching-kids-day-702-another-bfs-to-generate-binary-strings-without-adjacent-zeros
title: "Another BFS to Generate Binary Strings Without Adjacent Zeros"
description: "Do we need to carry a full string in every queue entry?"
date: 2024-09-20
updated: 2026-12-26
tags: [Teaching Kids Programming, Stacks and queues, Binary strings, Breadth-first search, Bit manipulation]
lesson:
  day: 702
  titleZh: "生成不带相邻零的二进制字符串: 另一种广度优先搜索算法BFS"
  seconds: 631
  youtube: "3fgbgRbarso"
  bilibili: https://www.bilibili.com/video/BV14ZPbehEw2/
  weibo: https://weibo.com/1858482220/PffvN7mTt
  helloacm: https://helloacm.com/teaching-kids-programming-another-bfs-to-generate-binary-strings-without-adjacent-zeros/
  leetcode: https://leetcode.com/problems/generate-binary-strings-without-adjacent-zeros/
  related: [700, 695, 704]
---

Do we need to carry a full string in every queue entry?

A binary prefix can be stored as an integer together with its length. [Append a bit](/posts/teaching-kids-day-35-binary-and-decimal-conversion-algorithms) by doubling the value and adding that bit. After a nonempty prefix ending in zero, permit only a one.

The length is essential: `01` and `1` have the same numeric value. Restore the leading zeroes when printing the completed strings.

We can recover the leading zeroes by supplying a width when formatting each value. The width is shared by all entries in the same queue layer.

```python
width = 3
values = [2, 3, 5, 6, 7]
print([format(n, f"0{width}b") for n in values])  # ['010', '011', '101', '110', '111']
```

A nonempty prefix with an [odd numeric value](/posts/teaching-kids-day-635-maximum-odd-binary-number) ends in 1, so either bit may follow. For value zero we need to check the length: the empty prefix may accept a zero, but the one-bit prefix `0` may not.
