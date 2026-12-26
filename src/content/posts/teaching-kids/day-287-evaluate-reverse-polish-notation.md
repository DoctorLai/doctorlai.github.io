---
slug: teaching-kids-day-287-evaluate-reverse-polish-notation
title: "Evaluate Reverse Polish Notation"
description: "A postfix expression tells us when both operands are ready."
date: 2021-09-16
updated: 2026-12-26
tags: [Teaching Kids Programming, Stacks and queues, Reverse Polish notation, Expression evaluation, Stacks]
lesson:
  day: 287
  titleZh: "通过堆栈计算逆波兰表达式(RPN)的算法"
  seconds: 1065
  youtube: "fOd-7zMRwi8"
  bilibili: https://www.bilibili.com/video/BV13f4y1w78P/
  helloacm: https://helloacm.com/teaching-kids-programming-evaluate-reverse-polish-notation/
  leetcode: https://leetcode.com/problems/evaluate-reverse-polish-notation/
  related: [25, 4, 498]
---

A postfix expression tells us when both operands are ready.

Read `8 3 - 2 *`. Push 8 and 3, then pop twice for subtraction. The first value removed is the right operand, so compute `8 - 3`. Push 5 and multiply by 2 to get 10.

Swapping the pop order can go unnoticed with addition. Test subtraction and division as well.

For a well-formed expression, every binary operator consumes two values and returns one. At the end there should be exactly one result on the stack.

```python
from operator import sub, mul
ops = {"-": sub, "*": mul}
stack = []
for token in "8 3 - 2 *".split():
    if token in ops:
        right, left = stack.pop(), stack.pop()
        stack.append(ops[token](left, right))
    else:
        stack.append(int(token))
print(stack)  # [10]
```

Division adds a rounding choice. For `-7 3 /` the linked problem rounds towards zero and expects `-2`. Python's `-7 // 3` gives `-3`, so a test using only positive operands would miss the difference.
