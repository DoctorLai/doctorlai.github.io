---
slug: teaching-kids-day-231-group-integers
title: "Group Integers"
description: "Equal-sized groups of identical numbers impose a divisibility condition."
date: 2021-07-08
updated: 2026-12-26
tags: [Teaching Kids Programming, Number theory, Greatest common divisor, Frequency counting, Divisibility]
lesson:
  day: 231
  titleZh: "数字分组"
  seconds: 1028
  youtube: "_fgubw1B5Ho"
  bilibili: https://www.bilibili.com/video/BV1FV411s7Y1/
  helloacm: https://helloacm.com/teaching-kids-programming-group-integers/
  practice: https://leetcode.com/problems/x-of-a-kind-in-a-deck-of-cards/
  related: [13, 529, 403]
---

Equal-sized groups of identical numbers impose a divisibility condition.

Six red counters and nine blue counters can form groups of three. They cannot form groups of two because one blue counter would be left over.

The group size must divide [every frequency](/posts/teaching-kids-day-251-implement-the-counter-method-in-python). Compute the greatest common divisor of those counts and check whether it is at least two.

The greatest common divisor also gives the largest possible group size. Changing one frequency from nine to seven reduces it from three to one, making every nontrivial grouping impossible.

```python
from math import gcd
print(gcd(6, 9), gcd(6, 7))  # 3 1
```

Suppose there are twelve cards of one kind and eighteen of another. A common group size can be 2, 3 or 6. Finding the GCD gives 6, and its divisors give all the smaller choices.
