---
slug: teaching-kids-day-555-sum-of-number-and-its-reverse-bruteforce-algorithm
title: "Sum of Number and Its Reverse (Bruteforce Algorithm)"
description: "Can a number be written as an integer plus its digit reversal?"
date: 2023-01-12
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Digit reversal, Addition, Brute force]
lesson:
  day: 555
  titleZh: "数字和它的逆之和(穷举算法)"
  seconds: 815
  youtube: "5mYxLEk3Qrw"
  bilibili: https://www.bilibili.com/video/BV1yP4y167Lj/
  xigua: https://www.ixigua.com/7188947023058436612
  helloacm: https://helloacm.com/teaching-kids-programming-sum-of-number-and-its-reverse-bruteforce-algorithm/
  leetcode: https://leetcode.com/problems/sum-of-number-and-its-reverse/
  related: [675, 95]
---

Can a number be written as an integer plus its digit reversal?

Try 121. Choosing 29 gives `29 + 92 = 121`, so the search can stop. For a candidate ending in zero, such as 30, its reversal is the integer 3.

For a nonnegative target no candidate needs to exceed the target. Include zero itself, particularly when testing a target of zero.

A [generator](/posts/teaching-kids-day-60-re-implement-the-enumerate-in-python-using-yield-in-a-generator) lets us stop after finding the first witness. There can be several answers, so a different witness from the one on the board is not necessarily a mistake.

```python
target = 121
choices = (n for n in range(target + 1) if n + int(str(n)[::-1]) == target)
print(next(choices, None))  # 29
```

Reversing a positive integer with trailing zeroes shortens it. For 120 the reversed value is 21, so 141 has a witness even though the two addends have different lengths.
