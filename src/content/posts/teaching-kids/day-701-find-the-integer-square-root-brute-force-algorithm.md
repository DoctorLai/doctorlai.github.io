---
slug: teaching-kids-day-701-find-the-integer-square-root-brute-force-algorithm
title: "Find the Integer Square Root (Brute Force Algorithm)"
description: "When searching for an integer square root, which side of a failed guess is the answer on?"
date: 2024-09-13
tags: [Teaching Kids Programming, Binary search]
lesson:
  day: 701
  titleZh: "整数平方根(穷举算法)"
  seconds: 999
  youtube: "m2yoW1FxOSU"
  bilibili: https://www.bilibili.com/video/BV1R5FgeVEsK/
  weibo: https://weibo.com/1858482220/Pb9ntuV45
  helloacm: https://helloacm.com/teaching-kids-programming-find-the-integer-square-root-brute-force-algorithm/
  leetcode: https://leetcode.com/problems/sqrtx/
---

When searching for an integer square root, which side of a failed guess is the answer on?

For 18, test successive squares 1, 4, 9, 16 and 25. The last successful candidate is 4. If the square equals the target exactly, that candidate is already the answer.

Start the best value at zero so an input of zero works. Count the guesses before trying a faster binary search.

A convenient stopping test looks one step ahead. At the end the current square must fit and the next square must be too large.

```python
n, root = 18, 0
while (root + 1) ** 2 <= n:
    root += 1
print(root, root ** 2, (root + 1) ** 2)  # 4 16 25
```
