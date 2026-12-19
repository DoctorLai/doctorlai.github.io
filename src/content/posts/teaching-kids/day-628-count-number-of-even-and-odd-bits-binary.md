---
slug: teaching-kids-day-628-count-number-of-even-and-odd-bits-binary
title: "Count Number of Even and Odd Bits (Binary)"
description: "An even bit position is different from an even bit value."
date: 2023-09-04
tags: [Teaching Kids Programming, Bit manipulation]
lesson:
  day: 628
  titleZh: "数整数上奇数和偶数位上的1的个数(二进制)"
  seconds: 888
  youtube: "Zaivn5Chu54"
  bilibili: https://www.bilibili.com/video/BV15p4y1A7y8/
  xigua: https://www.ixigua.com/7278710464618431017
  helloacm: https://helloacm.com/teaching-kids-programming-number-of-even-and-odd-bits/
  leetcode: https://leetcode.com/problems/number-of-even-and-odd-bits/
---

An even bit position is different from an even bit value.

Number the positions of `10110` from the right, starting at zero. The set bits are at positions 1, 2 and 4, so two sit at even indices and one at an odd index.

Inspect the low bit and alternate counters as the number shifts right. Reversing the indexing convention changes the answer for even-length strings.
