---
slug: teaching-kids-day-118-recursive-backtracking-algorithm-to-compute-the-combinations
title: "Recursive Backtracking Algorithm to Compute the Combinations"
description: "How do we generate combinations without generating their rearrangements too?"
date: 2021-03-17
updated: 2026-12-26
tags: [Teaching Kids Programming, Backtracking, Combinations, Recursion, Pruning]
lesson:
  day: 118
  titleZh: "递归组合算法"
  seconds: 1006
  youtube: "S4bXLpou9CE"
  bilibili: https://www.bilibili.com/video/BV115411P7D5/
  helloacm: https://helloacm.com/teaching-kids-programming-recursive-backtracking-algorithm-to-compute-the-combinations/
  practice: https://leetcode.com/problems/combinations/
  related: [93, 519, 466]
---

How do we generate combinations without generating their rearrangements too?

To choose two numbers from 1 through 4, choose 2 first and restrict the next choice to 3 or 4. The pair `(1, 2)` has already appeared under the branch that started at 1.

Passing the next allowed start index keeps every path increasing. Stop a branch if it has fewer candidates left than places to fill.

Choosing nothing is a valid combination when the requested size is zero. That gives recursion a successful [base case](/posts/teaching-kids-day-1-recursion-in-five-minutes) even when there are no items left to consider.

```python
from itertools import combinations
print(list(combinations([1, 2, 3], 0)))  # [()]
```

Suppose we still need three numbers from 1 through 5. Starting with 4 cannot work because only 5 remains. Stopping the first loop at 3 removes that whole unsuccessful branch.
