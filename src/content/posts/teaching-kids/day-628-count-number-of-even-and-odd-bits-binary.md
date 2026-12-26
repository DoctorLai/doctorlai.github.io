---
slug: teaching-kids-day-628-count-number-of-even-and-odd-bits-binary
title: "Count Number of Even and Odd Bits (Binary)"
description: "An even bit position is different from an even bit value."
date: 2023-09-04
updated: 2026-12-26
tags: [Teaching Kids Programming, Bit manipulation, Bit positions, Parity, Set bits]
lesson:
  day: 628
  titleZh: "数整数上奇数和偶数位上的1的个数(二进制)"
  seconds: 888
  youtube: "Zaivn5Chu54"
  bilibili: https://www.bilibili.com/video/BV15p4y1A7y8/
  xigua: https://www.ixigua.com/7278710464618431017
  helloacm: https://helloacm.com/teaching-kids-programming-number-of-even-and-odd-bits/
  leetcode: https://leetcode.com/problems/number-of-even-and-odd-bits/
  related: [79, 658]
---

An even bit position is different from an even bit value.

Number the positions of `10110` from the right, starting at zero. The set bits are at positions 1, 2 and 4, so two sit at [even indices](/posts/teaching-kids-day-401-sort-even-and-odd-indices-independently-merge-and-sort-algorithm) and one at an odd index.

Inspect the low bit and alternate counters as the number shifts right. Reversing the indexing convention changes the answer for even-length strings.

Python writes [binary strings](/posts/teaching-kids-day-35-binary-and-decimal-conversion-algorithms) with the highest bit first. Reversing that order before slicing makes the first item correspond to bit zero.

```python
bits = format(22, "b")[::-1]
print(bits[::2].count("1"), bits[1::2].count("1"))  # 2 1
```

Doubling a nonnegative integer shifts every set bit one position left. The counts at even and odd indices should therefore exchange places. The extra zero at index 0 contributes to neither count.
