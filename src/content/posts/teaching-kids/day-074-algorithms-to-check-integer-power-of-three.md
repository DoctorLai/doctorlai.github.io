---
slug: teaching-kids-day-74-algorithms-to-check-integer-power-of-three
title: "Algorithms to Check Integer Power of Three"
description: "Repeated exact division reveals whether a number is a power of three."
date: 2021-02-01
updated: 2026-12-26
tags: [Teaching Kids Programming, Number theory, Powers of three, Divisibility, Integer division]
lesson:
  day: 74
  titleZh: "整数是否是3的N次方的算法"
  seconds: 903
  youtube: "H2-7talharo"
  bilibili: https://www.bilibili.com/video/BV1hf4y1675h/
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-check-integer-power-of-three/
  leetcode: https://leetcode.com/problems/power-of-three/
  related: [75, 46]
---

Repeated exact division reveals whether a number is a power of three.

Starting at 81 gives 27, 9, 3 and finally 1. Starting at 45 gives 15 and 5, where the remainder prevents another exact division.

Accept 1 because the [exponent can be zero](/posts/teaching-kids-day-54-logarithm-algorithm-to-compute-the-power-x-n-function). Reject nonpositive inputs before the loop: dividing zero by three would never change it.

Using integer division avoids any rounding near a power. Only divide after checking the remainder.

```python
def power_of_three(n):
    while n > 1 and n % 3 == 0:
        n //= 3
    return n == 1


print([power_of_three(x) for x in (0, 1, 45, 81)])  # [False, True, False, True]
```

Test the neighbours of a power as well as the power itself. Both 242 and 244 fail at the first division, while 243 reaches 1 in five divisions. The number of successful divisions gives the exponent.
