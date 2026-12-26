---
slug: teaching-kids-day-10-two-algorithms-to-compute-inverse-factorials
title: "Two Algorithms to Compute Inverse Factorials"
description: "Given a factorial, can we recover the number that produced it?"
date: 2020-11-30
updated: 2026-12-26
tags: [Teaching Kids Programming, Number theory, Factorials, Inverse functions, Divisibility]
lesson:
  day: 10
  titleZh: "求反阶乘的两种算法"
  seconds: 703
  youtube: "4PiFoPR4ww8"
  bilibili: https://www.bilibili.com/video/BV1ci4y157RN/
  helloacm: https://helloacm.com/teaching-kids-programming-two-algorithms-to-compute-inverse-factorials/
  practice: https://leetcode.com/problems/preimage-size-of-factorial-zeroes-function/
  related: [71, 212]
---

Given a factorial, can we recover the number that produced it?

Start at 120 and divide by 2, 3, 4 and 5 in turn. The quotients are 60, 20, 5 and 1, so `120 = 5!`. Reject a non-exact division rather than rounding.

Alternatively grow a product until it reaches or passes the target. Try 121, then consider why 1 has two possible answers if zero is allowed.

For positive indices the [running product](/posts/teaching-kids-day-155-implement-the-accumulate-function-in-python) increases strictly after 1. If it passes the target, no later product can bring it back down.

```python
target = 121
n, product = 1, 1
while product < target:
    n += 1
    product *= n
print(n if product == target else None)  # None
```

Counting trailing zeroes loses information. The factorials from `5!` through `9!` all end in exactly one zero, while `10!` ends in two. An inverse question can therefore have several answers.
