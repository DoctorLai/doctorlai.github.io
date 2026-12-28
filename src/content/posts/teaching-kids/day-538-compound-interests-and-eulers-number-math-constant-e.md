---
slug: teaching-kids-day-538-compound-interests-and-eulers-number-math-constant-e
title: "Compound Interests and Euler's number (Math Constant E)"
description: "How much difference does the compounding interval make when the nominal annual rate stays fixed?"
date: 2022-11-14
updated: 2026-12-28
tags: [Teaching Kids Programming, Maths, Compound interest, Euler's number, Exponential growth]
lesson:
  day: 538
  titleZh: "复利和欧拉数(数学常数 E)"
  seconds: 963
  youtube: "j5v27O8A0eU"
  bilibili: https://www.bilibili.com/video/BV1o84y1k7Ff/
  xigua: https://www.ixigua.com/7167669972225753603
  helloacm: https://helloacm.com/teaching-kids-programming-compound-interests-and-eulers-number-math-constant-e/
  practice: https://leetcode.com/problems/powx-n/
  related: [404, 422]
---

How much difference does the compounding interval make when the nominal annual rate stays fixed?

With a starting value of 1 and a nominal rate of 100%, one annual step gives 2. Two half-year steps give `1.5² = 2.25`. Four quarterly steps give `1.25⁴`, about 2.44.

For `n` equal periods the expression is `(1 + 1/n)ⁿ`. As the intervals shrink, the value approaches Euler's number, about 2.71828. Try evaluating the power by [repeated squaring](/posts/teaching-kids-day-54-logarithm-algorithm-to-compute-the-power-x-n-function).

The first few compounding frequencies show that the gain from each doubling gets smaller. The rounded values are for display only.

```python
periods = (1, 2, 4, 12, 365)
print([round((1 + 1 / n) ** n, 4) for n in periods])  # [2.0, 2.25, 2.4414, 2.613, 2.7146]
```

Start with 100 coins and split the year in two. The first payment adds 50 coins. The second adds 75 because the first 50 coins now earn interest too. Those extra 25 coins explain the difference from annual payment.

Learning can compound too, which is one reason I [solve a coding problem every day](/posts/2026/2840-days-of-leetcode#the-power-of-compounding).
