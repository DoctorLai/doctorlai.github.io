---
slug: teaching-kids-day-588-sum-the-multiples-in-a-range-using-venn-diagram-math-and-bruteforce-algorithm
title: "Sum the Multiples in a Range using Venn Diagram (Math and Bruteforce Algorithm)"
description: "Adding the multiples of 3, 5 and 7 separately can count the same number several times."
date: 2023-04-24
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Multiples, Venn diagrams, Inclusion-exclusion]
lesson:
  day: 588
  titleZh: "使用维恩图对范围内的倍数求和(数学+穷举搜索)"
  seconds: 1275
  youtube: "NO90iowKgCg"
  bilibili: https://www.bilibili.com/video/BV1qM411G7PT/
  xigua: https://www.ixigua.com/7227587070137631293
  helloacm: https://helloacm.com/teaching-kids-programming-sum-the-multiples-in-a-range-using-venn-diagram-math-and-bruteforce-algorithm/
  leetcode: https://leetcode.com/problems/sum-multiples/
  related: [230, 637, 6]
---

Adding the multiples of 3, 5 and 7 separately can count the same number several times.

Up to 15 the multiples of 3 sum to 45, those of 5 to 30 and those of 7 to 21. Fifteen appears in two lists, so subtract it once to obtain 81.

For larger limits subtract all pairwise overlaps and restore the triple overlap. Check the formula against a direct loop.

The direct version visits each candidate once. The `any` test accepts 15 on its first matching divisor and never adds a second copy for 5.

```python
divisors = (3, 5, 7)
values = [x for x in range(1, 16) if any(x % d == 0 for d in divisors)]
print(sum(values))  # 81
```

At 105 all three circles meet. Adding the three totals includes 105 three times. Subtracting the three pairwise overlaps removes it three times, so the final correction puts one copy back.
