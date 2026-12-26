---
slug: teaching-kids-day-519-three-algorithms-to-compute-the-combination-number-recursion-dynamic-programming-math
title: "Three Algorithms to Compute the Combination Number (Recursion, Dynamic Programming, Math)"
description: "How many ways can we choose two people from a group of five?"
date: 2022-09-11
updated: 2026-12-26
tags: [Teaching Kids Programming, Combinatorics, Binomial coefficients, Recursion, Dynamic programming]
lesson:
  day: 519
  titleZh: "计算组合数的三种算法(数学, 递归, 动态规划)"
  seconds: 917
  youtube: "IHQLCIiG6Bk"
  bilibili: https://www.bilibili.com/video/BV1uD4y1B7i5/
  xigua: https://www.ixigua.com/7142813770488906252
  helloacm: https://helloacm.com/teaching-kids-programming-three-algorithms-to-compute-the-combination-number/
  leetcode: https://leetcode.com/problems/combinations/
  related: [93, 118, 707]
---

How many ways can we choose two people from a group of five?

Counting ordered selections gives `5 × 4`, but every pair appears twice, so the answer is ten. Alternatively split the choices into those including a particular person and those excluding that person: four plus six.

The second method gives [Pascal's recurrence](/posts/teaching-kids-day-52-pascal-triangle-algorithms-and-applications). A table avoids [repeating branches](/posts/teaching-kids-day-98-introduction-to-dynamic-programming-algorithm) of the recursive calculation.

Python's `comb` is a useful check on both the table and the recursive version. Choosing two items to keep is equivalent to choosing three to leave out.

```python
from math import comb
print(comb(5, 2), comb(5, 3), comb(4, 1) + comb(4, 2))  # 10 10 10
```

Number the children 1 through 5. There are 20 ways to pick a first and second child in order. A pair such as 2 and 4 appears in both orders, so dividing by two gives ten groups.
