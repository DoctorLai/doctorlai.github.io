---
slug: teaching-kids-day-175-cartesian-product-in-python-via-depth-first-search-algorithm
title: "Cartesian Product in Python via Depth First Search Algorithm"
description: "A Cartesian product makes one independent choice from each group."
date: 2021-05-13
updated: 2026-12-28
tags: [Teaching Kids Programming, Backtracking, Cartesian product, Depth-first search, Python]
lesson:
  day: 175
  titleZh: "深度优先算法实现笛卡尔积"
  seconds: 1330
  youtube: "At2ro2rOZuQ"
  bilibili: https://www.bilibili.com/video/BV1f54y1577S/
  helloacm: https://helloacm.com/teaching-kids-programming-implementation-of-cartesian-product-in-python-via-depth-first-search-algorithm/
  practice: https://leetcode.com/problems/letter-combinations-of-a-phone-number/
  related: [499, 433, 687]
---

A Cartesian product makes one independent choice from each group.

With colours red and blue and sizes S, M and L, choosing red creates three branches. Choosing blue creates the other three. Each complete path contains one colour and one size.

Append a choice, recurse on the next group and [remove the choice on return](/posts/teaching-kids-day-111-recursive-permutation-algorithm). An empty group leaves no complete paths.

The built-in iterator makes a useful check for a handwritten depth-first version. The final group changes fastest in this ordering.

```python
from itertools import product
choices = list(product(["red", "blue"], ["S", "M", "L"]))
print(len(choices), choices[0], choices[-1])  # 6 ('red', 'S') ('blue', 'L')
```

A phone keypad makes the branching visible. Digit 2 offers three letters and 7 offers four. Each first letter starts four different two-letter answers, giving twelve in total.
