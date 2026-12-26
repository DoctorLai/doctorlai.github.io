---
slug: teaching-kids-day-340-python-function-to-find-the-mode-in-an-array-most-frequent-number
title: "Python Function to Find the Mode in an Array (Most Frequent Number)"
description: "The mode is a value with the largest count, not the largest value."
date: 2021-11-25
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Mode, Frequency counting, Python]
lesson:
  day: 340
  titleZh: "数组中的众数的计算 (Mode, 数学)"
  seconds: 483
  youtube: "k98pAC2vb_0"
  bilibili: https://www.bilibili.com/video/BV1Fg411K7hy/
  xigua: https://www.ixigua.com/7034614572531057189
  helloacm: https://helloacm.com/teaching-kids-programming-python-function-to-find-the-mode-in-an-array-most-frequent-number/
  practice: https://leetcode.com/problems/top-k-frequent-elements/
  related: [443, 138]
---

The mode is a value with the largest count, not the largest value.

In `[7, 3, 7, 2, 3, 7]`, the count of 7 reaches three. A [table of frequencies](/posts/teaching-kids-day-251-implement-the-counter-method-in-python) makes that comparison independent of the order in which the numbers arrive.

Remove one 7 and there is a tie. Decide whether to return the first mode, the smallest mode or every mode before implementing the selection.

Python's `multimode` reports every winner in first-appearance order. Reversing the input can change that order without changing the winning frequencies.

```python
from statistics import multimode
print(multimode([7, 3, 7, 2, 3]))  # [7, 3]
```

For the two most frequent values, use the same table but keep the two biggest **counts**. In `[9, 2, 2, 4, 4, 4]`, the winners are 4 and 2; the largest value appears only once.
