---
slug: teaching-kids-day-113-dynamic-programming-algorithms-to-count-numbers-of-unique-digits
title: "Dynamic Programming Algorithms to Count Numbers of Unique Digits"
description: "How many numbers below 100 have no repeated decimal digit?"
date: 2021-03-12
updated: 2026-12-26
tags: [Teaching Kids Programming, Combinatorics, Unique digits, Permutations, Dynamic programming]
lesson:
  day: 113
  titleZh: "动态规划算法数不重复数字的数"
  seconds: 1944
  youtube: "wxbztCo4bTo"
  bilibili: https://www.bilibili.com/video/BV17i4y1K7KK/
  helloacm: https://helloacm.com/teaching-kids-programming-dynamic-programming-algorithms-to-count-numbers-with-unique-digits/
  leetcode: https://leetcode.com/problems/count-numbers-with-unique-digits/
  related: [93, 547]
---

How many numbers below 100 have no repeated decimal digit?

The ten one-digit numbers include zero. A two-digit number has nine choices for its first digit and nine for its second, because zero is available again but the first digit is not. That gives 91 numbers.

For three digits the next factor is eight. Why does allowing more than ten positions eventually stop increasing the count?

For length three we get `9 × 9 × 8 = 648` possibilities. Adding the 91 shorter numbers gives 739 below 1,000, which is small enough to check directly.

```python
print(sum(len(set(str(n))) == len(str(n)) for n in range(1000)))  # 739
```

Ten places are enough to use every decimal digit. An eleventh place would [force a repeat](/posts/teaching-kids-day-666-n-repeated-element-in-size-2n-array-pigeonhole-principle), so raising the limit from `10^10` to `10^11` adds no new answers.
