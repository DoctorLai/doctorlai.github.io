---
slug: teaching-kids-day-290-final-value-of-variable-after-performing-operations-reduce
title: "Final Value of Variable After Performing Operations (Reduce)"
description: "A sequence of increments and decrements can be reduced to a single sum."
date: 2021-09-21
updated: 2026-12-26
tags: [Teaching Kids Programming, Python, reduce, Strings, Running totals]
lesson:
  day: 290
  titleZh: "变量自增或自减后的值(Reduce函数)"
  seconds: 796
  youtube: "EhabxbCpT54"
  bilibili: https://www.bilibili.com/video/BV11f4y1w7qk/
  helloacm: https://helloacm.com/teaching-kids-programming-final-value-of-variable-after-performing-operations-via-reduce-function/
  leetcode: https://leetcode.com/problems/final-value-of-variable-after-performing-operations/
  related: [155]
---

A sequence of increments and decrements can be reduced to a single sum.

In `['++X', 'X--', 'X++']`, the middle symbols are plus, minus and plus. Starting from zero, add 1, subtract 1 and add 1, finishing at 1.

Prefix and postfix forms affect the value returned by an expression in some languages, but here only the final value matters.

Each operation is worth one step in one of two directions. A [generator expression](/posts/teaching-kids-day-60-re-implement-the-enumerate-in-python-using-yield-in-a-generator) lets `sum` do the accumulation without keeping a second list.

```python
ops = ["++X", "X--", "X++"]
print(sum(1 if op[1] == "+" else -1 for op in ops))  # 1
```

The operations can be rearranged without changing their final total. Pair each increment with a decrement and cross them both out. The unpaired operations tell us the sign and size of the answer.
