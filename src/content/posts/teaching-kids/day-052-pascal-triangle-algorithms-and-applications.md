---
slug: teaching-kids-day-52-pascal-triangle-algorithms-and-applications
title: "Pascal Triangle Algorithms and Applications"
description: "Each interior number in Pascal's triangle has two parents."
date: 2021-01-10
updated: 2027-01-02
tags: [Teaching Kids Programming, Combinatorics, Pascal's triangle, Binomial coefficients, Recurrence relations]
lesson:
  day: 52
  titleZh: "杨辉三角形(Pascal)的求解算法和应用"
  seconds: 1301
  youtube: "uUdXScH-Qe0"
  bilibili: https://www.bilibili.com/video/BV1NK4y1W7iP/
  helloacm: https://helloacm.com/teaching-kids-programming-pascal-triangle-algorithms-and-applications/
  justyy: https://justyy.com/archives/70410
  practice: https://leetcode.com/problems/pascals-triangle/
  related: [707, 519, 634]
---

Each interior number in Pascal's triangle has two parents.

Start with `[1, 3, 3, 1]`. Add neighbouring pairs and put a 1 at each end to obtain `[1, 4, 6, 4, 1]`. The 6 counts the ways to [choose two objects from four](/posts/teaching-kids-day-93-introduction-to-permutation-and-combination).

Separate those choices into ones that use the last object and ones that do not. That explains the two 3s above the 6.

To build another row, pad the old one on opposite ends and add the two lists [position by position](/posts/teaching-kids-day-59-re-implement-the-zip-and-zip-longest-function-in-python). The padding also handles the two outer ones.

```python
row = [1, 3, 3, 1]
print([a + b for a, b in zip([0] + row, row + [0])])  # [1, 4, 6, 4, 1]
```

Add the entries of each row. The totals go 1, 2, 4, 8 and 16 because every old entry contributes to two new positions, including the two entries at the ends.

Try drawing the first 32 rows with a dot for each odd number and a space for each even one. Can you see [the Sierpinski triangle](/posts/2027/what-a-1983-computer-could-draw#the-sierpinski-triangle)?
