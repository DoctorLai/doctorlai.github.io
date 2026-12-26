---
slug: teaching-kids-day-547-finding-3-digit-even-numbers-permutations-brute-force
title: "Finding 3-Digit Even Numbers (Permutations, Brute Force)"
description: "What makes a three-digit arrangement an even number?"
date: 2022-12-18
updated: 2026-12-26
tags: [Teaching Kids Programming, Combinatorics, Permutations, Even numbers, Brute force]
lesson:
  day: 547
  titleZh: "查找3位偶数的算法(排列和穷举)"
  seconds: 1053
  youtube: "fFDGGw1QM2Q"
  bilibili: https://www.bilibili.com/video/BV1SK411q7PD/
  xigua: https://www.ixigua.com/7179918021144773172
  helloacm: https://helloacm.com/teaching-kids-programming-finding-3-digit-even-numbers-permutations-brute-force/
  leetcode: https://leetcode.com/problems/finding-3-digit-even-numbers/
  related: [548, 549, 111]
---

What makes a three-digit arrangement an even number?

The first digit cannot be zero, and the [last digit must be even](/posts/teaching-kids-day-225-largest-odd-number-in-string). With tiles `[0, 1, 2]`, the legal results are 102, 120 and 210. Each uses every tile at most once.

For repeated digits, check the [frequency requirements](/posts/teaching-kids-day-251-implement-the-counter-method-in-python) of each even number from 100 through 998. This also gives the output in sorted order.

A small permutation check must reject a leading zero before turning the digits into a number. The set also takes care of repeated tiles.

```python
from itertools import permutations
answers = {100*a + 10*b + c for a, b, c in permutations([0, 1, 2])
           if a and c % 2 == 0}
print(sorted(answers))  # [102, 120, 210]
```

We can turn the search around and list the 450 even numbers from 100 to 998. For each one, check whether its three digits are available in the required counts. Each answer then appears only once.
