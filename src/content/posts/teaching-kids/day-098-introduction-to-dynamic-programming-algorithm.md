---
slug: teaching-kids-day-98-introduction-to-dynamic-programming-algorithm
title: "Introduction to Dynamic Programming Algorithm"
description: "Why does remembering a Fibonacci answer change the running time so much?"
date: 2021-02-25
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Fibonacci numbers, Memoization, Overlapping subproblems]
lesson:
  day: 98
  titleZh: "动态规划算法简介"
  seconds: 1300
  youtube: "y01I9QSyLR4"
  bilibili: https://www.bilibili.com/video/BV1XU4y1W7XZ/
  helloacm: https://helloacm.com/teaching-kids-programming-introduction-to-dynamic-programming-algorithm/
  leetcode: https://leetcode.com/problems/fibonacci-number/
  related: [3, 100, 680]
---

Why does remembering a Fibonacci answer change the running time so much?

Both branches of `F(6)` eventually request `F(3)`. A memo table lets the first request compute it and later requests reuse the value. Only the arguments 0 through 6 need entries.

A bottom-up loop fills those entries in [dependency order](/posts/teaching-kids-day-370-topological-sort-algorithm-on-directed-graphs-course-schedule-bfs). Cross out each value after its last use and count how many slots you really need.

A small experiment makes the cache visible. The first request computes seven distinct inputs; the second request for six can be answered immediately.

```python
from functools import cache


@cache
def fib(n):
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)


print(fib(6), fib(6), fib.cache_info().misses)  # 8 8 7
```

Clearing the cache between calls is a useful comparison. Computing the same Fibonacci number again will now visit all the smaller inputs that the second call previously skipped.
