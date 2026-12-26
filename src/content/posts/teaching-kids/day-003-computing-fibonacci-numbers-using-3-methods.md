---
slug: teaching-kids-day-3-computing-fibonacci-numbers-using-3-methods
title: "Computing Fibonacci Numbers using 3 Methods"
description: "The Fibonacci recurrence is short, but how much work does it do?"
date: 2020-11-23
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Fibonacci numbers, Recursion, Memoization]
lesson:
  day: 3
  titleZh: "求斐波那契数列的三种算法"
  seconds: 694
  youtube: "VJ57zFL5QmQ"
  bilibili: https://www.bilibili.com/video/BV1zz4y1k7CJ/
  helloacm: https://helloacm.com/teaching-kids-programming-computing-fibonacci-numbers-using-3-methods/
  leetcode: https://leetcode.com/problems/fibonacci-number/
  related: [98, 319, 280]
---

The Fibonacci recurrence is short, but how much work does it do?

Draw the calls for `F(5)`. Both `F(4)` and `F(3)` ask for `F(2)`. [Plain recursion](/posts/teaching-kids-day-1-recursion-in-five-minutes) repeats that work; [a cache](/posts/teaching-kids-day-680-the-cache-function-decorator-in-python) answers the second request immediately.

For a third version start with `a, b = 0, 1` and repeat `a, b = b, a + b`. After five steps `a` is 5. Where did all the earlier results go?

The earlier numbers can be discarded because only the last two feed the next step. Both expressions on the right use the old values of `a` and `b`.

```python
a, b = 0, 1
for _ in range(5):
    a, b = b, a + b
print(a)  # 5
```

A quick check for a missing step is to print the pair before the first update. It should already describe positions zero and one. After `n` updates the pair describes positions `n` and `n + 1`.
