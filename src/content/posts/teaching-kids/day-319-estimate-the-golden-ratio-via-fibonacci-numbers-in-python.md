---
slug: teaching-kids-day-319-estimate-the-golden-ratio-via-fibonacci-numbers-in-python
title: "Estimate the Golden Ratio via Fibonacci Numbers in Python"
description: "Successive Fibonacci ratios give increasingly good guesses for the golden ratio."
date: 2021-10-30
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Golden ratio, Fibonacci numbers, Convergence]
lesson:
  day: 319
  titleZh: "黄金分割点的斐波那契数列估值算法"
  seconds: 1438
  youtube: "yjrsbCNDQ5Y"
  bilibili: https://www.bilibili.com/video/BV1fL4y1i7MC/
  xigua: https://www.ixigua.com/7024841592208884255
  helloacm: https://helloacm.com/golden-ratio/
  leetcode: https://leetcode.com/problems/fibonacci-number/
  related: [331, 3, 398]
---

Successive Fibonacci ratios give increasingly good guesses for the golden ratio.

Dividing neighbouring terms gives `3/2`, `5/3`, `8/5` and `13/8`. Those values move back and forth around 1.618. Each new ratio equals one plus the reciprocal of the previous one.

If the ratios converge to a positive value `r`, then `r = 1 + 1/r`. [Solve that quadratic](/posts/teaching-kids-day-296-finding-real-roots-of-a-quadratic-equation) and compare with the next ratio.

Start the division only after the previous term has become nonzero. Rounding the displayed ratio is fine because the next term uses the exact integers, not that rounded value.

```python
a, b = 1, 1
ratios = []
for _ in range(5):
    a, b = b, a + b
    ratios.append(round(b / a, 4))
print(ratios)  # [2.0, 1.5, 1.6667, 1.6, 1.625]
```

Suppose the latest ratio is `r`. Adding the last two Fibonacci numbers makes the next ratio `1 + 1/r`. Starting at 1 gives 2, then 1.5, then about 1.67, alternating around the limit.
