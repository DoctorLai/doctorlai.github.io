---
slug: teaching-kids-day-50-pythagorean-theorem-and-algorithm-to-find-pythagorean-numbers
title: "Pythagorean Theorem and Algorithm to Find Pythagorean Numbers"
description: "We can recognise right triangles using only integer arithmetic."
date: 2021-01-08
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Pythagorean theorem, Right triangles, Perfect squares]
lesson:
  day: 50
  titleZh: "勾股定理证明和求解算法"
  seconds: 860
  youtube: "F39ycJQO6i8"
  bilibili: https://www.bilibili.com/video/BV1FX4y1K7ZQ/
  helloacm: https://helloacm.com/teaching-kids-programming-pythagorean-theorem-and-algorithm-to-find-pythagorean-numbers/
  practice: https://leetcode.com/problems/count-square-sum-triples/
  related: [234, 70]
---

We can recognise right triangles using only integer arithmetic.

For legs 3 and 4, the sum of the squares is `9 + 16 = 25`, the square of 5. To look for more triples up to a limit, store the [possible squares in a set](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) and test each pair of legs.

Decide whether `(3, 4, 5)` and `(4, 3, 5)` count as one solution or two before writing the loops.

This loop keeps only [one ordering of the two legs](/posts/teaching-kids-day-93-introduction-to-permutation-and-combination). Starting the second leg just after the first avoids reporting the same triangle twice.

```python
squares = {i * i for i in range(1, 11)}
pairs = [(a, b) for a in range(1, 11) for b in range(a + 1, 11)
         if a * a + b * b in squares]
print(pairs)  # [(3, 4), (6, 8)]
```

In the linked exercise the order of the two legs counts. With a limit of 5 there is only one triangle shape, but `(3, 4, 5)` and `(4, 3, 5)` contribute two answers.
