---
slug: teaching-kids-day-230-multiples-of-3-and-7
title: "Multiples of 3 and 7"
description: "How many multiples of seven must we try when building a sum from threes and sevens?"
date: 2021-07-07
updated: 2026-12-26
tags: [Teaching Kids Programming, Number theory, Multiples, Divisibility, Linear combinations]
lesson:
  day: 230
  titleZh: "3和7的倍数"
  seconds: 899
  youtube: "MpChpv5tcxM"
  bilibili: https://www.bilibili.com/video/BV14h41167pF/
  helloacm: https://helloacm.com/teaching-kids-programming-multiples-of-3-and-7/
  practice: https://leetcode.com/problems/number-of-ways-to-buy-pens-and-pencils/
  related: [588, 371]
---

How many multiples of seven must we try when building a sum from threes and sevens?

For 13, taking one 7 leaves 6, divisible by 3. For 11, neither zero nor one 7 leaves a multiple of 3.

Three sevens can be replaced by seven threes with no change in total. Testing zero, one and two sevens is enough, provided the remainder is nonnegative.

The replacement argument puts a [constant upper bound](/posts/teaching-kids-day-18-introduction-to-algorithmic-complexity) on the number of trials, even for a very large total. Only the nonnegative remainders are eligible.

```python
def possible(n):
    return any(7 * k <= n and (n - 7 * k) % 3 == 0 for k in range(3))


print(possible(13), possible(11))  # True False
```

For a budget rather than an exact total, a remainder is allowed. With 10 units and prices 7 and 3, buying one expensive item leaves two choices for the cheaper item: buy none or buy one.
