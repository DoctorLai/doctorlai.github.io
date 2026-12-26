---
slug: teaching-kids-day-1-recursion-in-five-minutes
title: "Recursion in Five Minutes"
description: "What does a recursive call leave unfinished?"
date: 2020-11-22
updated: 2026-12-26
tags: [Teaching Kids Programming, Recursion, Call stack, Base cases, Python]
lesson:
  day: 1
  titleZh: "五分钟讲递归"
  seconds: 294
  youtube: "uMD-9jdqxOA"
  bilibili: https://www.bilibili.com/video/BV1Va411F7qT/
  helloacm: https://helloacm.com/teaching-kids-programming-recursion-in-five-minutes/
  practice: https://leetcode.com/problems/reverse-linked-list/
  related: [3, 47, 306]
---

What does a recursive call leave unfinished?

To add the [numbers from 1 to 4](/posts/teaching-kids-day-17-math-induction-tool-sum-of-integers-and-sum-of-squares), write `total(4) = 4 + total(3)`. Each call puts one addition on hold. At `total(0)` we can finally return zero, and the waiting additions give 1, 3, 6 and 10.

Draw the four waiting calls. What happens if the argument starts at -1 and the only stopping test is equality with zero?

Starting at -1 sends the next call to -2, further from zero. This version rejects that input before it has a chance to recurse.

```python
def total(n):
    if n < 0:
        raise ValueError("Use a non-negative number")
    return 0 if n == 0 else n + total(n - 1)


print(total(4))  # 10
```

The call stack holds a separate `n` for each unfinished addition. When `total(1)` returns, the caller still remembers its own `n` is 2. That is how the right number gets added on the way back.
