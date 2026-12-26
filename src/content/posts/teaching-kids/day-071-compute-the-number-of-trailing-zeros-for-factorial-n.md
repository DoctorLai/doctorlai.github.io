---
slug: teaching-kids-day-71-compute-the-number-of-trailing-zeros-for-factorial-n
title: "Compute the Number of Trailing Zeros for Factorial N"
description: "A trailing zero needs a pair of factors, 2 and 5."
date: 2021-01-29
updated: 2026-12-26
tags: [Teaching Kids Programming, Number theory, Factorials, Trailing zeros, Prime factors]
lesson:
  day: 71
  titleZh: "计算N阶乘尾巴零的个数"
  seconds: 1363
  youtube: "UrOAFizkGJw"
  bilibili: https://www.bilibili.com/video/BV1hA411u7m1/
  helloacm: https://helloacm.com/teaching-kids-programming-compute-the-number-of-trailing-zeros-for-factorial-n/
  practice: https://leetcode.com/problems/factorial-trailing-zeroes/
  related: [10, 330]
---

A trailing zero needs a pair of factors, 2 and 5.

There are plenty of even numbers in a factorial, so count the fives instead. Up to 25 there are five multiples of 5, but 25 contributes a second five. That makes six trailing zeroes in `25!`.

Divide repeatedly by 5 and add the integer quotients. At which input does a third term first appear?

The third term arrives at 125, which contains [three factors of five](/posts/teaching-kids-day-581-distinct-prime-factors-of-product-of-array-math). Checking the totals at 124 and 125 reveals the jump.

```python
def zeros(n):
    count = 0
    while n > 0:
        n //= 5
        count += n
    return count


print(zeros(124), zeros(125))  # 28 31
```

There is no factorial with exactly five trailing zeroes. At 24 the count is four, and multiplying by 25 adds two more factors of five at once. The count cannot go back down.
