---
slug: teaching-kids-day-641-count-the-digits-that-divide-a-number-three-algorithms
title: "Count the Digits That Divide a Number (Three Algorithms)"
description: "When a digit occurs twice, should it contribute twice to the divisor count?"
date: 2023-10-26
updated: 2026-12-26
tags: [Teaching Kids Programming, Number theory, Decimal digits, Divisibility, Remainders]
lesson:
  day: 641
  titleZh: "数数字中相除的位数(三种算法)"
  seconds: 1270
  youtube: "BmLyrk6gJds"
  bilibili: https://www.bilibili.com/video/BV11w411M7mY/
  xigua: https://www.ixigua.com/7298445433452528180
  helloacm: https://helloacm.com/teaching-kids-programming-count-the-digits-that-divide-a-number-three-algorithms/
  leetcode: https://leetcode.com/problems/count-the-digits-that-divide-a-number/
  related: [564, 11]
---

When a digit occurs twice, should it contribute twice to the divisor count?

For 121, both copies of 1 divide the original number, while 2 does not. Count two successful positions. A [set of digits](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) would accidentally combine them.

Preserve the original dividend while taking digits from a working copy. If extending the exercise to inputs containing zero, skip zero before computing a remainder.

The condition below short-circuits before taking a remainder with a zero divisor. The [generator](/posts/teaching-kids-day-60-re-implement-the-enumerate-in-python-using-yield-in-a-generator) visits repeated digits separately, as the question requires.

```python
n = 121
digits = map(int, str(n))
print(sum(d != 0 and n % d == 0 for d in digits))  # 2
```

Keep the original number separate from the working copy used to extract digits. For 128 the last digit 8 divides 128 exactly. Testing it after shortening the number to 12 would give the wrong answer.
