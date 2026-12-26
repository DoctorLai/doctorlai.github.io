---
slug: teaching-kids-day-89-recursive-algorithm-to-compute-the-square-root
title: "Recursive Algorithm to Compute the Square Root"
description: "How can a recursive call make the square-root problem smaller?"
date: 2021-02-16
updated: 2026-12-26
tags: [Teaching Kids Programming, Recursion, Integer square root, Divide and conquer, Perfect squares]
lesson:
  day: 89
  titleZh: "连分数计算开平方算法"
  seconds: 1187
  youtube: "jk3qxz9D-Pw"
  bilibili: https://www.bilibili.com/video/BV1PA411M7n2/
  helloacm: https://helloacm.com/teaching-kids-programming-recursive-algorithm-to-compute-the-square-root/
  practice: https://leetcode.com/problems/sqrtx/
  related: [49, 701, 706]
---

How can a recursive call make the square-root problem smaller?

For a nonnegative integer, first find the integer square root of `n // 4`. Doubling that answer leaves just two candidates: the doubled value and its successor.

For 27 the smaller problem is 6, whose integer root is 2. Compare 5 squared with 27 to choose between 4 and 5. Stop directly at 0 and 1.

Each [recursive step](/posts/teaching-kids-day-1-recursion-in-five-minutes) removes [two binary digits](/posts/teaching-kids-day-35-binary-and-decimal-conversion-algorithms) of the input. On the way back up, a single square comparison decides whether to add one.

```python
def root(n):
    if n < 2:
        return n
    low = 2 * root(n // 4)
    return low + 1 if (low + 1) ** 2 <= n else low


print([root(x) for x in (24, 25, 26)])  # [4, 5, 5]
```

Why only two candidates? If the smaller root is `k`, the original number lies between `(2k)²` and `(2k + 2)²`, excluding the upper endpoint. Its integer root can only be `2k` or `2k + 1`.
