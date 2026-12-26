---
slug: teaching-kids-day-658-check-if-bitwise-or-has-trailing-zeros-binary
title: "Check if Bitwise OR Has Trailing Zeros (Binary)"
description: "When does combining several integers with bitwise OR leave a zero at the end?"
date: 2024-01-07
updated: 2026-12-26
tags: [Teaching Kids Programming, Bit manipulation, Bitwise OR, Trailing zeros, Parity]
lesson:
  day: 658
  titleZh: "数组是否有两个数进行或位操作后有末尾零(二进制)"
  seconds: 496
  youtube: "hP2oJZLss50"
  bilibili: https://www.bilibili.com/video/BV1Ei4y1W7zc/
  xigua: https://www.ixigua.com/7326254432780288521
  helloacm: https://helloacm.com/teaching-kids-programming-check-if-bitwise-or-has-trailing-zeros-binary/
  leetcode: https://leetcode.com/problems/check-if-bitwise-or-has-trailing-zeros/
  related: [628, 71]
---

When does combining several integers with bitwise OR leave a zero at the end?

The [final bit stays zero](/posts/teaching-kids-day-635-maximum-odd-binary-number) only if every chosen number is even. For `[3, 4, 6]`, the pair 4 and 6 works: `100 OR 110` gives `110`.

Since at least two items are required, stop after finding two even entries. A single even value surrounded by odd ones cannot work.

Try two copies of the same even number. They occupy different positions and may both be chosen. Counting [distinct even values in a set](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) would incorrectly reject that input.

```python
nums = [3, 4, 4]
print(sum(x % 2 == 0 for x in nums) >= 2)  # True
```

Look at the lowest bit alone. Combining a third even number with two even numbers keeps it zero. Adding any odd number sets it to one, and no later OR operation can clear it.
