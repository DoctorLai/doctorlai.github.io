---
slug: teaching-kids-day-430-compute-the-number-of-consecutive-ones-less-than-k-using-top-down-dynamic-programming-algorithm-recursion-plus-memoziation
title: "Compute the Number of Consecutive Ones Less than K using Top Down Dynamic Programming Algorithm (Recursion + Memoziation)"
description: "Counting possible win records requires remembering only the current streak."
date: 2022-03-25
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Consecutive ones, Memoization, Recursion]
lesson:
  day: 430
  titleZh: "自顶向下动态规划算法(递归+记忆)计算小于或等于K次连续的数量"
  seconds: 778
  youtube: "RGzQ3ijM-BM"
  bilibili: https://www.bilibili.com/video/BV1Xu411q7oN/
  xigua: https://www.ixigua.com/7079333909418377765
  helloacm: https://helloacm.com/teaching-kids-programming-compute-the-number-of-consecutive-ones-less-than-k-using-top-down-dynamic-programming-algorithm-recursion-memoziation/
  practice: https://leetcode.com/problems/non-negative-integers-without-consecutive-ones/
  related: [667, 695]
---

Counting possible win records requires remembering only the current streak.

For three games with at most one consecutive win, the valid records are `LLL`, `LLW`, `LWL`, `WLL` and `WLW`. A loss [resets the streak](/posts/teaching-kids-day-170-three-consecutive-odds); a win extends it only if the limit allows.

Cache by games remaining and streak length. With no games left, a legal prefix has exactly one completion.

Try limiting the win streak to zero. Only the all-loss record survives. A limit at least as large as the number of games admits every sequence of wins and losses.

```python
from functools import cache


@cache
def ways(left, streak, limit):
    if left == 0:
        return 1
    lose = ways(left - 1, 0, limit)
    win = ways(left - 1, streak + 1, limit) if streak < limit else 0
    return lose + win


print([ways(3, 0, k) for k in range(4)])  # [1, 5, 7, 8]
```

With [no adjacent wins](/posts/teaching-kids-day-704-generate-binary-strings-without-adjacent-zeros-fibonacci-number-derived-formula-math-and-recursion) allowed, a record can start with a loss or with a win followed by a loss. For four games those choices leave three or two games, giving `5 + 3 = 8` records.
